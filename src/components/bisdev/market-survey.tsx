'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, FileText, Trash2 } from 'lucide-react';
import { Input } from '../ui/input';
import { useToast } from '@/hooks/use-toast';
import React from 'react';

const uploadedFiles = [
    { name: 'Analisis Kompetitor Q3 2024.pdf', size: '1.2 MB' },
    { name: 'Survey_Demografi_BSD.xlsx', size: '800 KB' },
];

export default function MarketSurvey() {
  const { toast } = useToast();

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      toast({
        title: 'File Uploaded',
        description: `${file.name} has been successfully uploaded.`,
      });
      // Here you would typically handle the file upload to a server
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Survey Data</CardTitle>
        <CardDescription>Upload and manage market research files.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
            {uploadedFiles.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-2 border rounded-md">
                    <div className="flex items-center gap-2">
                        <FileText className="h-5 w-5 text-muted-foreground" />
                        <div>
                            <p className="text-sm font-medium">{file.name}</p>
                            <p className="text-xs text-muted-foreground">{file.size}</p>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                </div>
            ))}
        </div>
        <div className="relative">
            <Button asChild variant="outline" className="w-full cursor-pointer">
                <div>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload New Survey
                </div>
            </Button>
            <Input 
                id="file-upload"
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleUpload}
            />
        </div>
      </CardContent>
    </Card>
  );
}
