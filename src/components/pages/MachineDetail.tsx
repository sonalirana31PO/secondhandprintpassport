import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Gauge,
  Download,
  Share2,
  Heart,
  MessageSquare,
  FileText,
  Wrench,
  Activity,
  Shield,
  Play,
  ChevronLeft,
  ChevronRight,
  Clock,
  Zap,
  Thermometer,
  Vibrate,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import {
  mockMachines,
  mockServiceRecords,
  mockInspectionReports,
  mockDocuments,
  generateSensorData,
} from '@/lib/mockData';
import { useApp } from '@/App';
import { StatusChip } from '@/components/StatusChip';
import { ConditionBadge } from '@/components/ConditionBadge';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

export function MachineDetail() {
  const { machineId } = useParams();
  const navigate = useNavigate();
  const { userRole } = useApp();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');

  const machine = mockMachines.find((m) => m.id === machineId);

  if (!machine) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-xl font-semibold text-slate-900">Machine not found</h2>
        <Button variant="outline" className="mt-4" onClick={() => navigate('/machines')}>
          Back to Catalog
        </Button>
      </div>
    );
  }

  const serviceRecords = mockServiceRecords.filter((r) => r.machineId === machine.id);
  const inspectionReports = mockInspectionReports.filter((r) => r.machineId === machine.id);
  const documents = mockDocuments.filter((d) => d.machineId === machine.id);
  const sensorData = generateSensorData(machine.id, timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90);

  const chartData = sensorData
    .filter((_, i) => i % (timeRange === '7d' ? 4 : timeRange === '30d' ? 12 : 24) === 0)
    .map((reading) => ({
      time: new Date(reading.timestamp).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      vibration: reading.vibration.toFixed(2),
      temperature: reading.temperature.toFixed(1),
    }));

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % machine.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + machine.images.length) % machine.images.length);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/machines')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">{machine.name}</h1>
              <StatusChip status={machine.status} />
            </div>
            <p className="mt-1 text-slate-500">
              {machine.brand} {machine.model} • Serial: {machine.serialNumber}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <Heart className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Share2 className="h-4 w-4" />
          </Button>
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Download Passport
          </Button>
          {userRole === 'buyer' && (
            <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
              <MessageSquare className="h-4 w-4" />
              Send Inquiry
            </Button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column - Images and Details */}
        <div className="space-y-6 lg:col-span-2">
          {/* Image Gallery */}
          <Card className="overflow-hidden">
            <div className="relative aspect-video bg-slate-100">
              <img
                src={machine.images[currentImageIndex]}
                alt={machine.name}
                className="h-full w-full object-cover"
              />
              {machine.images.length > 1 && (
                <>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2"
                    onClick={prevImage}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                    onClick={nextImage}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                  <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                    {machine.images.map((_, index) => (
                      <button
                        key={index}
                        className={`h-2 w-2 rounded-full transition-colors ${
                          index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                        onClick={() => setCurrentImageIndex(index)}
                      />
                    ))}
                  </div>
                </>
              )}
              {machine.videos.length > 0 && (
                <Button
                  variant="secondary"
                  className="absolute bottom-4 right-4 gap-2"
                >
                  <Play className="h-4 w-4" />
                  Watch Video
                </Button>
              )}
            </div>
            <CardContent className="p-4">
              <div className="flex gap-2 overflow-x-auto">
                {machine.images.map((img, index) => (
                  <button
                    key={index}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 ${
                      index === currentImageIndex ? 'border-blue-600' : 'border-transparent'
                    }`}
                    onClick={() => setCurrentImageIndex(index)}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="specs" className="w-full">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="specs">Specifications</TabsTrigger>
              <TabsTrigger value="history">Service History</TabsTrigger>
              <TabsTrigger value="sensors">Sensor Data</TabsTrigger>
              <TabsTrigger value="inspections">Inspections</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
            </TabsList>

            {/* Specifications Tab */}
            <TabsContent value="specs" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle>Technical Specifications</CardTitle>
                  <CardDescription>Detailed machine specifications and features</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-900">Print Specifications</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Max Sheet Size</span>
                          <span className="font-medium">{machine.specs.maxSheetSize}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Min Sheet Size</span>
                          <span className="font-medium">{machine.specs.minSheetSize}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Max Speed</span>
                          <span className="font-medium">{machine.specs.maxSpeed.toLocaleString()} sph</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Colors</span>
                          <span className="font-medium">{machine.specs.colors}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Coating Units</span>
                          <span className="font-medium">{machine.specs.coatingUnits}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Perfecting</span>
                          <span className="font-medium">{machine.specs.perfecting ? 'Yes' : 'No'}</span>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-semibold text-slate-900">Physical Specifications</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Dimensions (L x W x H)</span>
                          <span className="font-medium">
                            {machine.specs.dimensions.length / 1000}m x{' '}
                            {machine.specs.dimensions.width / 1000}m x{' '}
                            {machine.specs.dimensions.height / 1000}m
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Weight</span>
                          <span className="font-medium">{(machine.specs.weight / 1000).toFixed(1)} tons</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Power Requirements</span>
                          <span className="font-medium">{machine.specs.power}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Separator className="my-6" />
                  <div>
                    <h4 className="mb-3 font-semibold text-slate-900">Automation Features</h4>
                    <div className="flex flex-wrap gap-2">
                      {machine.specs.automation.map((feature) => (
                        <Badge key={feature} variant="secondary">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Service History Tab */}
            <TabsContent value="history" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Wrench className="h-5 w-5" />
                    Service History
                  </CardTitle>
                  <CardDescription>Complete maintenance and repair timeline</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative space-y-0">
                    {serviceRecords.length > 0 ? (
                      serviceRecords.map((record, index) => (
                        <div key={record.id} className="relative flex gap-4 pb-8 last:pb-0">
                          {index < serviceRecords.length - 1 && (
                            <div className="absolute left-3 top-8 h-full w-0.5 bg-slate-200" />
                          )}
                          <div className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100">
                            <div className="h-2 w-2 rounded-full bg-blue-600" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <p className="font-medium text-slate-900">{record.title}</p>
                                <p className="text-sm text-slate-500">{record.description}</p>
                              </div>
                              <div className="text-right">
                                <Badge variant="outline" className="capitalize">
                                  {record.type.replace('-', ' ')}
                                </Badge>
                                {record.cost && (
                                  <p className="mt-1 font-mono text-sm text-slate-600">
                                    €{record.cost.toLocaleString()}
                                  </p>
                                )}
                              </div>
                            </div>
                            <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-3 w-3" />
                                {new Date(record.date).toLocaleDateString()}
                              </span>
                              {record.technician && (
                                <span>By: {record.technician}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-center text-slate-500">No service records available</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Sensor Data Tab */}
            <TabsContent value="sensors" className="mt-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="h-5 w-5" />
                        Sensor Data
                      </CardTitle>
                      <CardDescription>Real-time machine health monitoring</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      {(['7d', '30d', '90d'] as const).map((range) => (
                        <Button
                          key={range}
                          variant={timeRange === range ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setTimeRange(range)}
                        >
                          {range}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {/* Key Metrics */}
                  <div className="mb-6 grid grid-cols-4 gap-4">
                    <div className="rounded-lg border border-slate-200 p-4">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Clock className="h-4 w-4" />
                        <span className="text-xs">Operating Hours</span>
                      </div>
                      <p className="mt-1 font-mono text-xl font-bold text-slate-900">
                        {machine.operatingHours.toLocaleString()}
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-200 p-4">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Zap className="h-4 w-4" />
                        <span className="text-xs">Impressions</span>
                      </div>
                      <p className="mt-1 font-mono text-xl font-bold text-slate-900">
                        {(machine.impressionCount / 1000000).toFixed(1)}M
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-200 p-4">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Vibrate className="h-4 w-4" />
                        <span className="text-xs">Avg Vibration</span>
                      </div>
                      <p className="mt-1 font-mono text-xl font-bold text-emerald-600">
                        2.3 mm/s
                      </p>
                    </div>
                    <div className="rounded-lg border border-slate-200 p-4">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Thermometer className="h-4 w-4" />
                        <span className="text-xs">Avg Temperature</span>
                      </div>
                      <p className="mt-1 font-mono text-xl font-bold text-slate-900">
                        38°C
                      </p>
                    </div>
                  </div>

                  {/* Chart */}
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200" />
                        <XAxis dataKey="time" className="text-xs" />
                        <YAxis className="text-xs" />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="vibration"
                          name="Vibration (mm/s)"
                          stroke="#2563eb"
                          strokeWidth={2}
                          dot={false}
                        />
                        <Line
                          type="monotone"
                          dataKey="temperature"
                          name="Temperature (°C)"
                          stroke="#f97316"
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Inspections Tab */}
            <TabsContent value="inspections" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Inspection Reports
                  </CardTitle>
                  <CardDescription>Third-party verified condition assessments</CardDescription>
                </CardHeader>
                <CardContent>
                  {inspectionReports.length > 0 ? (
                    <div className="space-y-6">
                      {inspectionReports.map((report) => (
                        <div key={report.id} className="rounded-lg border border-slate-200 p-6">
                          <div className="mb-4 flex items-start justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                                <span className="font-semibold text-slate-900">
                                  Verified Inspection
                                </span>
                              </div>
                              <p className="mt-1 text-sm text-slate-500">
                                By {report.inspector} • {report.company}
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-slate-500">Overall Score</span>
                                <ConditionBadge score={Math.round(report.overallScore)} size="lg" />
                              </div>
                              <p className="mt-1 text-sm text-slate-500">
                                {new Date(report.date).toLocaleDateString()}
                              </p>
                            </div>
                          </div>

                          <h4 className="mb-3 font-medium text-slate-900">Component Scores</h4>
                          <div className="mb-4 space-y-3">
                            {report.components.map((component) => (
                              <div key={component.name} className="flex items-center gap-4">
                                <span className="w-40 text-sm text-slate-600">{component.name}</span>
                                <Progress value={component.score * 10} className="flex-1" />
                                <span className="w-8 text-right font-mono text-sm font-medium">
                                  {component.score}
                                </span>
                              </div>
                            ))}
                          </div>

                          {report.findings.length > 0 && (
                            <div className="mb-4">
                              <h4 className="mb-2 font-medium text-slate-900">Key Findings</h4>
                              <ul className="space-y-1 text-sm text-slate-600">
                                {report.findings.map((finding, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                                    {finding}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {report.recommendations.length > 0 && (
                            <div>
                              <h4 className="mb-2 font-medium text-slate-900">Recommendations</h4>
                              <ul className="space-y-1 text-sm text-slate-600">
                                {report.recommendations.map((rec, i) => (
                                  <li key={i} className="flex items-start gap-2">
                                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                                    {rec}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <Button variant="outline" className="mt-4 gap-2">
                            <Download className="h-4 w-4" />
                            Download Full Report
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-slate-500">No inspection reports available</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Documents Tab */}
            <TabsContent value="documents" className="mt-4">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Documents
                  </CardTitle>
                  <CardDescription>Certificates, manuals, and compliance documents</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 md:grid-cols-2">
                    {documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between rounded-lg border border-slate-200 p-4 transition-colors hover:bg-slate-50"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100">
                            <FileText className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">{doc.name}</p>
                            <p className="text-sm text-slate-500 capitalize">{doc.type}</p>
                          </div>
                        </div>
                        <Button variant="ghost" size="icon">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Price Card */}
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
            <CardContent className="p-6">
              <div className="mb-4">
                <p className="text-sm text-slate-500">Asking Price</p>
                <p className="font-mono text-3xl font-bold text-blue-600">
                  €{machine.price.toLocaleString()}
                </p>
              </div>
              <div className="space-y-2">
                <Button className="w-full gap-2 bg-blue-600 hover:bg-blue-700">
                  <MessageSquare className="h-4 w-4" />
                  Request Quote
                </Button>
                <Button variant="outline" className="w-full gap-2">
                  <Shield className="h-4 w-4" />
                  Request Inspection
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Condition Card */}
          <Card>
            <CardHeader>
              <CardTitle>Condition Score</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 text-4xl font-bold text-emerald-600">
                    {machine.condition}
                  </div>
                  <p className="mt-2 font-medium text-emerald-600">
                    {machine.condition >= 8 ? 'Excellent' : machine.condition >= 6 ? 'Good' : 'Fair'}
                  </p>
                  <p className="text-sm text-slate-500">Out of 10</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Details Card */}
          <Card>
            <CardHeader>
              <CardTitle>Key Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                  <Calendar className="h-5 w-5 text-slate-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Year</p>
                  <p className="font-medium">{machine.year}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                  <Gauge className="h-5 w-5 text-slate-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Operating Hours</p>
                  <p className="font-medium">{machine.operatingHours.toLocaleString()} hrs</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                  <Zap className="h-5 w-5 text-slate-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Impressions</p>
                  <p className="font-medium">{(machine.impressionCount / 1000000).toFixed(0)}M</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100">
                  <MapPin className="h-5 w-5 text-slate-600" />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Location</p>
                  <p className="font-medium">{machine.location}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Seller Card */}
          <Card>
            <CardHeader>
              <CardTitle>Seller Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100">
                  <span className="font-semibold text-blue-600">HM</span>
                </div>
                <div>
                  <p className="font-medium text-slate-900">Mueller Druckmaschinen GmbH</p>
                  <p className="text-sm text-slate-500">Stuttgart, Germany</p>
                </div>
              </div>
              <Separator className="my-4" />
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>Verified Seller</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                <Shield className="h-4 w-4 text-blue-500" />
                <span>12 machines listed</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
