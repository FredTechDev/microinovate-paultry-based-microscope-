import { useState } from 'react'
import { Upload, Microscope, AlertCircle, CheckCircle2, Loader2, Info } from 'lucide-react'

interface DiagnosisResult {
  diagnosis: string;
  scientific_name: string;
  severity: string;
  recommendation: string;
  confidence: number;
}

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setResult(null);
      setError(null);
    }
  };

  const handleSubmit = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:8000/diagnose', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to get diagnosis');
      }

      const data = await response.json();
      setResult(data.result);
    } catch (err) {
      setError('Error connecting to the diagnostic engine. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Microscope className="w-8 h-8 text-blue-600" />
          <h1 className="text-xl font-bold text-slate-800">MicroInovate</h1>
        </div>
        <div className="text-sm font-medium text-slate-500">Poultry Diagnostic Tool v1.0</div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Upload Section */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Upload className="w-5 h-5" /> Upload Sample Image
              </h2>
              
              <div 
                className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                  preview ? 'border-blue-200 bg-blue-50' : 'border-slate-300 hover:border-blue-400'
                }`}
              >
                {preview ? (
                  <div className="space-y-4">
                    <img src={preview} alt="Sample preview" className="max-h-64 mx-auto rounded-lg shadow-md" />
                    <button 
                      onClick={() => {setFile(null); setPreview(null); setResult(null);}}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Remove image
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer space-y-2 block">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto">
                      <Upload className="w-6 h-6 text-slate-400" />
                    </div>
                    <div className="text-sm text-slate-600">
                      <span className="font-semibold text-blue-600">Click to upload</span> or drag and drop
                    </div>
                    <div className="text-xs text-slate-400">Microscope image (JPEG, PNG)</div>
                    <input type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                  </label>
                )}
              </div>

              <button
                disabled={!file || loading}
                onClick={handleSubmit}
                className={`w-full mt-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                  !file || loading 
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                    : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200'
                }`}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Analyzing...
                  </>
                ) : (
                  'Run AI Diagnosis'
                )}
              </button>
            </div>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {!result && !error && !loading && (
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center space-y-4 h-full flex flex-col justify-center">
                <Info className="w-12 h-12 text-slate-300 mx-auto" />
                <div>
                  <h3 className="text-slate-800 font-semibold">Ready for analysis</h3>
                  <p className="text-sm text-slate-500">Upload a microscope image from the farm to see the AI-powered diagnostic results here.</p>
                </div>
              </div>
            )}

            {loading && (
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 text-center space-y-4 h-full flex flex-col justify-center">
                <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto" />
                <div>
                  <h3 className="text-slate-800 font-semibold">Processing Image</h3>
                  <p className="text-sm text-slate-500">Extracting features and running classification models...</p>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 p-6 rounded-2xl border border-red-100 flex gap-4">
                <AlertCircle className="w-6 h-6 text-red-500 shrink-0" />
                <p className="text-sm text-red-700 font-medium">{error}</p>
              </div>
            )}

            {result && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className={`px-6 py-4 flex items-center justify-between ${
                  result.severity === 'High' ? 'bg-red-50 border-b border-red-100' : 
                  result.severity === 'Moderate' ? 'bg-amber-50 border-b border-amber-100' : 
                  'bg-emerald-50 border-b border-emerald-100'
                }`}>
                  <div className="flex items-center gap-2">
                    {result.severity === 'None' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <AlertCircle className={`w-5 h-5 ${result.severity === 'High' ? 'text-red-600' : 'text-amber-600'}`} />
                    )}
                    <span className={`font-bold ${
                      result.severity === 'High' ? 'text-red-700' : 
                      result.severity === 'Moderate' ? 'text-amber-700' : 
                      'text-emerald-700'
                    }`}>
                      {result.diagnosis} Detected
                    </span>
                  </div>
                  <div className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded bg-white/50">
                    {result.severity} Severity
                  </div>
                </div>

                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <div className="text-xs text-slate-400 uppercase font-bold tracking-tight">Scientific Name</div>
                      <div className="text-slate-700 font-medium italic">{result.scientific_name}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs text-slate-400 uppercase font-bold tracking-tight">AI Confidence</div>
                      <div className="text-slate-700 font-medium">{(result.confidence * 100).toFixed(1)}%</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs text-slate-400 uppercase font-bold tracking-tight">Actionable Recommendation</div>
                    <div className="bg-slate-50 p-4 rounded-xl text-slate-700 text-sm leading-relaxed border border-slate-100">
                      {result.recommendation}
                    </div>
                  </div>

                  <div className="pt-4 border-t flex gap-2">
                    <button className="flex-1 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                      Export Report
                    </button>
                    <button className="flex-1 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-semibold hover:bg-blue-100">
                      Consult Vet
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="max-w-4xl mx-auto px-6 py-12 text-center">
        <p className="text-slate-400 text-sm">
          Developed for sustainable poultry farming. 
          <br />© 2026 MicroInovate AI Solutions.
        </p>
      </footer>
    </div>
  )
}

export default App
