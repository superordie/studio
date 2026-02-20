'use client';

import { useState, useEffect } from 'react';
import { Upload, Wand2 } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import * as mammoth from 'mammoth';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { useResume } from '@/context/resume-context';
import { useToast } from '@/hooks/use-toast';
import { autofillFromResumeAction } from '@/lib/actions';
import { initialResumeData } from '@/lib/initial-data';

export function AutofillForm() {
  const { resume, setResume } = useResume();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  useEffect(() => {
    // Set workerSrc for pdfjs-dist. Using a CDN for simplicity.
    // In a production app, you'd likely want to host this yourself.
    pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setFile(event.target.files[0]);
    }
  };

  const extractTextFromPdf = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async (event) => {
        if (!event.target?.result) return reject('Failed to read file');
        try {
          const typedarray = new Uint8Array(event.target.result as ArrayBuffer);
          const pdf = await pdfjsLib.getDocument(typedarray).promise;
          let fullText = '';
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const content = await page.getTextContent();
            const pageText = content.items.map(item => (item as any).str).join(' ');
            fullText += pageText + '\n';
          }
          resolve(fullText);
        } catch (error) {
          reject('Failed to parse PDF.');
        }
      };
      reader.onerror = () => reject('Failed to read file.');
      reader.readAsArrayBuffer(file);
    });
  };

  const extractTextFromTxt = async (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (!event.target?.result) return reject('Failed to read file');
        resolve(event.target.result as string);
      };
      reader.onerror = () => reject('Failed to read file.');
      reader.readAsText(file);
    });
  };

  const extractTextFromDocx = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = async (event) => {
            if (!event.target?.result) return reject('Failed to read file');
            try {
                const result = await mammoth.extractRawText({ arrayBuffer: event.target.result as ArrayBuffer });
                resolve(result.value);
            } catch (error) {
                reject('Failed to parse .docx file');
            }
        };
        reader.onerror = () => reject('Failed to read file.');
        reader.readAsArrayBuffer(file);
    });
  };

  const handleAutofill = async () => {
    if (!file) {
      toast({ title: 'No file selected', description: 'Please select a resume file to autofill.', variant: 'destructive' });
      return;
    }

    setIsProcessing(true);
    toast({ title: 'Processing Resume...', description: 'The AI is analyzing your document. This may take a moment.' });

    try {
      let resumeText = '';
      if (file.type === 'application/pdf') {
        resumeText = await extractTextFromPdf(file);
      } else if (file.type === 'text/plain') {
        resumeText = await extractTextFromTxt(file);
      } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || file.name.endsWith('.docx')) {
        resumeText = await extractTextFromDocx(file);
      } else {
        throw new Error('Unsupported file type. Please upload a PDF, TXT, or DOCX file.');
      }

      if (!resumeText.trim()) {
        throw new Error('Could not extract text from the file.');
      }
      
      const result = await autofillFromResumeAction({ resumeText });

      if (result.success && result.data) {
        // We have the data, now we need to merge it with our resume structure,
        // adding IDs and filling in any blanks to make it more robust.
        const aiData = result.data;
        const newResume = {
            basics: { ...initialResumeData.basics, ...aiData.basics },
            about: { ...initialResumeData.about, ...aiData.about },
            experience: aiData.experience?.map(exp => ({
                id: crypto.randomUUID(),
                role: exp.role || '',
                company: exp.company || '',
                startDate: exp.startDate || '',
                endDate: exp.endDate || '',
                responsibilities: [
                    exp.responsibilities?.[0] || '',
                    exp.responsibilities?.[1] || '',
                    exp.responsibilities?.[2] || '',
                ] as [string, string, string],
            })) || [],
            education: aiData.education?.map(edu => ({
                id: crypto.randomUUID(),
                institution: edu.institution || '',
                degree: edu.degree || '',
                startDate: edu.startDate || '',
                endDate: edu.endDate || '',
            })) || [],
            projects: aiData.projects?.map(proj => ({
                id: crypto.randomUUID(),
                title: proj.title || '',
                description: proj.description || '',
                evidence: proj.evidence || [],
                coverImage: `https://picsum.photos/seed/${crypto.randomUUID()}/600/400`,
            })) || [],
        };
        
        // Set a new random profile image on autofill
        newResume.basics.profileImage = `https://picsum.photos/seed/${crypto.randomUUID()}/200/200`;
        
        setResume(newResume);
        toast({ title: 'Success!', description: 'Your profile has been autofilled. Please review the information.' });
      } else {
        throw new Error(result.error || 'The AI failed to process your resume.');
      }

    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
      toast({ title: 'Autofill Failed', description: errorMessage, variant: 'destructive' });
    } finally {
      setIsProcessing(false);
      setFile(null);
      // Reset file input
      const fileInput = document.getElementById('resume-upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
    }
  };

  return (
    <Card className="bg-black/20 backdrop-blur-lg border-white/10">
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><Wand2 className="text-primary"/> AI Autofill</CardTitle>
            <CardDescription>
                Upload your resume (PDF, TXT, or DOCX) and let our AI assistant automatically fill out your profile information. Please review all fields for accuracy after autofilling.
            </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
                 <Input
                    id="resume-upload"
                    type="file"
                    accept=".pdf,.txt,.docx"
                    onChange={handleFileChange}
                    className="flex-grow bg-transparent"
                    disabled={isProcessing}
                />
                <div className="w-40">
                  {file && <span className="text-sm text-muted-foreground truncate">{file.name}</span>}
                </div>
            </div>
        </CardContent>
        <CardFooter>
            <Button onClick={handleAutofill} disabled={isProcessing || !file}>
                {isProcessing ? 'Processing...' : <><Upload className="mr-2 h-4 w-4" /> Autofill from Resume</>}
            </Button>
        </CardFooter>
    </Card>
  );
}
