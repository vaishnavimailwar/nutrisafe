import { useState } from "react";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { predictNutritionKNN, predictRiskNB, getRecommendations, calculateBMI } from "@/lib/nutrisafe-engine";
import { CONDITION_LABELS, DOCTORS } from "@/lib/nutrisafe-data";
import { saveAs } from "file-saver";

import { 
  Chart as ChartJS, 
  RadialLinearScale, 
  ArcElement, 
  Tooltip, 
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import { PolarArea } from 'react-chartjs-2';

import { Activity, Heart, Apple, AlertTriangle, Download, ChevronRight, Info, User, Stethoscope, Calendar, MessageSquare } from "lucide-react";

// Register ChartJS components
ChartJS.register(
  RadialLinearScale, 
  ArcElement, 
  Tooltip, 
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

interface FormData {
  name: string;
  age: number;
  weight: number;
  hemoglobin: number;
  trimester: string;
  conditions: string;
}

export default function Dashboard() {
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const { toast } = useToast();

  const { register, handleSubmit, setValue, watch } = useForm<FormData>({
    defaultValues: {
      name: "",
      age: 25,
      weight: 60,
      hemoglobin: 12.5,
      trimester: "1",
      conditions: "0"
    }
  });

  const formValues = watch();

  const onSubmit = (data: FormData) => {
    if (!data.name) {
      toast({
        title: "Name Required",
        description: "Please enter the patient's name to proceed.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const input = {
        age: Number(data.age),
        weight: Number(data.weight),
        hemoglobin: Number(data.hemoglobin),
        trimester: Number(data.trimester),
        conditions: Number(data.conditions)
      };

      const nutritionPred = predictNutritionKNN(input, 5);
      const riskPred = predictRiskNB(input);
      const recs = getRecommendations(nutritionPred, riskPred.class, input.conditions);
      const bmi = calculateBMI(input.weight);

      setResults({
        name: data.name,
        nutrition: nutritionPred,
        risk: riskPred,
        recs,
        bmi,
        input
      });
      setLoading(false);
      toast({
        title: "Analysis Complete",
        description: `Health report generated for ${data.name}.`,
      });
    }, 800);
  };

  const downloadReport = () => {
    if (!results) return;
    const report = {
      patient_name: results.name,
      date: new Date().toISOString(),
      profile: results.input,
      analysis: {
        nutrition_status: results.nutrition,
        risk_level: results.risk.class,
        bmi: results.bmi
      },
      recommendations: results.recs
    };
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    saveAs(blob, `NutriSafe_Report_${results.name.replace(/\s+/g, '_')}.json`);
  };

  const handleBookSlot = (doctorName: string) => {
    toast({
      title: "Appointment Request Sent",
      description: `A booking request for ${doctorName} has been initiated.`,
      className: "bg-green-50 border-green-200"
    });
    setSelectedDoctor(null);
  };

  return (
    <div className="min-h-screen bg-background pb-20 font-sans">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Placeholder Logo */}
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
              N
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-primary tracking-tight">NutriSafe Mother</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Maternal Health Intelligence</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="border-none shadow-lg bg-white/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg font-display text-primary flex items-center gap-2">
                  <Stethoscope className="w-5 h-5" /> Patient Vitals
                </CardTitle>
                <CardDescription>Enter clinical markers for assessment.</CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  
                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name">Patient Name</Label>
                    <div className="relative">
                      <Input 
                        id="name" 
                        type="text"
                        placeholder="Jane Doe"
                        {...register("name")} 
                        className="pl-10 bg-white"
                      />
                      <User className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                    </div>
                  </div>

                  {/* Age */}
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <div className="relative">
                      <Input 
                        id="age" 
                        type="number" 
                        {...register("age")} 
                        className="pl-10 bg-white" 
                      />
                      <Activity className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                    </div>
                  </div>

                  {/* Weight */}
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <div className="relative">
                      <Input 
                        id="weight" 
                        type="number"
                        {...register("weight")} 
                        className="pl-10 bg-white" 
                      />
                      <div className="absolute left-3 top-3 font-bold text-xs text-muted-foreground">kg</div>
                    </div>
                  </div>

                  {/* Hemoglobin */}
                  <div className="space-y-2">
                    <Label htmlFor="hemoglobin">Hemoglobin (g/dL)</Label>
                    <div className="relative">
                      <Input 
                        id="hemoglobin" 
                        type="number" 
                        step="0.1"
                        {...register("hemoglobin")} 
                        className="pl-10 bg-white" 
                      />
                      <Heart className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                    </div>
                  </div>

                  {/* Trimester & Condition */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Trimester</Label>
                      <Select onValueChange={(v) => setValue("trimester", v)} defaultValue="1">
                        <SelectTrigger className="bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1st</SelectItem>
                          <SelectItem value="2">2nd</SelectItem>
                          <SelectItem value="3">3rd</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Condition</Label>
                      <Select onValueChange={(v) => setValue("conditions", v)} defaultValue="0">
                        <SelectTrigger className="bg-white">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(CONDITION_LABELS).map(([key, label]) => (
                            <SelectItem key={key} value={key}>{label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Submit */}
                  <Button 
                    type="submit" 
                    className="w-full bg-primary text-white font-bold"
                    disabled={loading}
                  >
                    {loading ? "Processing..." : "Analyze Health Status"}
                  </Button>

                </form>
              </CardContent>
            </Card>

            {/* Doctors List */}
            <Card className="border-none shadow-sm bg-white">
               <CardHeader>
                  <CardTitle className="text-md text-primary">Available Specialists</CardTitle>
               </CardHeader>
               <CardContent className="space-y-3">
                  {DOCTORS.map(doc => (
                    <div 
                      key={doc.id} 
                      onClick={() => setSelectedDoctor(doc)}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        Dr
                      </div>
                      <div className="flex-1 truncate">
                        <div className="text-sm font-bold truncate">{doc.name}</div>
                        <div className="text-xs text-muted-foreground truncate">{doc.specialty}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-primary" />
                    </div>
                  ))}
               </CardContent>
            </Card>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-8 space-y-6">
            {!results ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-10 border-2 border-dashed rounded-3xl border-muted-foreground/20 bg-white/40">
                <div className="bg-white p-4 rounded-full shadow-sm mb-4">
                  <Activity className="w-10 h-10 text-primary/40" />
                </div>
                <h3 className="text-xl font-semibold text-muted-foreground">Ready to Analyze</h3>
                <p className="text-muted-foreground/70 mt-2 max-w-md">
                  Enter the patient details to generate an AI-driven health assessment.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Title */}
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-primary">Medical Assessment Report</h2>
                  <Badge variant="outline" className="px-3">{new Date().toLocaleDateString()}</Badge>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Nutrition */}
                  <Card className={`border-l-4 shadow-md ${
                    results.nutrition === "Good" ? "border-green-500" :
                    results.nutrition === "Moderate" ? "border-yellow-500" :
                    "border-red-500"
                  }`}>
                    <CardHeader>
                      <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                        <Apple className="w-4 h-4" /> Nutrition Class
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{results.nutrition}</div>
                    </CardContent>
                  </Card>

                  {/* Risk */}
                  <Card className={`border-l-4 shadow-md ${
                    results.risk.class === "Low" ? "border-green-500" :
                    results.risk.class === "Medium" ? "border-yellow-500" :
                    "border-red-500"
                  }`}>
                    <CardHeader>
                      <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" /> Risk Level
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{results.risk.class}</div>
                    </CardContent>
                  </Card>

                  {/* BMI */}
                  <Card className="border-l-4 border-blue-500 shadow-md">
                    <CardHeader>
                      <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
                        <Activity className="w-4 h-4" /> BMI
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{results.bmi}</div>
                    </CardContent>
                  </Card>

                </div>

                {/* CHART + RECS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Risk Chart */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Bayesian Risk Distribution</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-64 w-full">
                        <PolarArea 
                          data={{
                            labels: ['Low', 'Medium', 'High'],
                            datasets: [{
                              data: [
                                Math.exp(results.risk.scores.Low) * 100, 
                                Math.exp(results.risk.scores.Medium) * 100, 
                                Math.exp(results.risk.scores.High) * 100
                              ],
                              backgroundColor: [
                                'rgba(75, 192, 192, 0.5)',
                                'rgba(255, 205, 86, 0.5)',
                                'rgba(255, 99, 132, 0.5)',
                              ]
                            }]
                          }}
                          options={{ responsive: true }}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Recommendations */}
                  <Card className="flex flex-col">
                    <CardHeader>
                      <CardTitle className="text-sm">Clinical Recommendations</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <Tabs defaultValue="diet">
                        <TabsList className="grid grid-cols-3 mb-4">
                          <TabsTrigger value="diet">Diet</TabsTrigger>
                          <TabsTrigger value="lifestyle">Lifestyle</TabsTrigger>
                          <TabsTrigger value="foods">Foods</TabsTrigger>
                        </TabsList>

                        <TabsContent value="diet" className="space-y-3">
                          {results.recs.diet.map((rec: string, i: number) => (
                            <div key={i} className="flex items-start gap-2 p-2 rounded-md hover:bg-muted/30">
                              <ChevronRight className="w-4 h-4 text-green-500" />
                              <span className="text-sm">{rec}</span>
                            </div>
                          ))}
                        </TabsContent>

                        <TabsContent value="lifestyle" className="space-y-3">
                          {results.recs.lifestyle.concat(results.recs.precautions).map((rec: string, i: number) => (
                            <div key={i} className="flex items-start gap-2 p-2 rounded-md hover:bg-muted/30">
                              <Activity className="w-4 h-4 text-blue-500" />
                              <span className="text-sm">{rec}</span>
                            </div>
                          ))}
                        </TabsContent>

                        <TabsContent value="foods">
                          <div className="flex flex-wrap gap-2">
                            {results.recs.foods.map((food: string, i: number) => (
                              <Badge key={i} variant="secondary" className="px-3 py-1 text-sm">
                                {food}
                              </Badge>
                            ))}
                          </div>
                        </TabsContent>
                      </Tabs>
                    </CardContent>

                    <CardFooter>
                      <Button className="w-full" variant="outline" onClick={downloadReport}>
                        <Download className="w-4 h-4 mr-2" /> Download Clinical Report
                      </Button>
                    </CardFooter>
                  </Card>

                </div>

              </div>
            )}
          </div>
        </div>

        {/* DOCTOR DIALOG */}
        <Dialog open={!!selectedDoctor} onOpenChange={() => setSelectedDoctor(null)}>
          <DialogContent className="sm:max-w-md">

            {selectedDoctor && (
              <>
                <DialogHeader>
                  <div className="flex items-center gap-4 mb-2">
                    {/* Placeholder doctor avatar */}
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl font-bold border-2 border-primary/20">
                      Dr
                    </div>
                    <div>
                      <DialogTitle>{selectedDoctor.name}</DialogTitle>
                      <DialogDescription className="text-primary font-medium">{selectedDoctor.specialty}</DialogDescription>
                      <div className="text-xs text-muted-foreground">{selectedDoctor.hospital}</div>
                    </div>
                  </div>
                </DialogHeader>
                
                <div className="space-y-4 py-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/30 p-3 rounded-md">
                    <Info className="w-4 h-4" />
                    {selectedDoctor.available 
                      ? "Available for immediate consultation." 
                      : "Currently unavailable. Next slot: Tomorrow 10:00 AM"}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="border rounded-lg p-3 text-center hover:border-primary/50 cursor-pointer">
                      <div className="text-sm font-bold mb-1">Today</div>
                      <div className="text-xs text-muted-foreground">14:00 - 14:30</div>
                    </div>
                    <div className="border rounded-lg p-3 text-center hover:border-primary/50 cursor-pointer">
                      <div className="text-sm font-bold mb-1">Tomorrow</div>
                      <div className="text-xs text-muted-foreground">09:00 - 09:30</div>
                    </div>
                  </div>
                </div>

                <DialogFooter className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => {
                    toast({ title: "Chat Initiated", description: "Secure chat window opening..." });
                    setSelectedDoctor(null);
                  }}>
                    <MessageSquare className="w-4 h-4 mr-2" /> Chat
                  </Button>
                  <Button className="flex-1" onClick={() => handleBookSlot(selectedDoctor.name)}>
                    <Calendar className="w-4 h-4 mr-2" /> Book Slot
                  </Button>
                </DialogFooter>
              </>
            )}

          </DialogContent>
        </Dialog>

      </main>
    </div>
  );
}
