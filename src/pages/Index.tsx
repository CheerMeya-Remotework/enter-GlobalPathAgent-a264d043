import { useState } from 'react';
import { PlanForm } from '@/components/PlanForm';
import { PlanDisplay } from '@/components/PlanDisplay';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Globe } from 'lucide-react';

const Index = () => {
  const [plan, setPlan] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGeneratePlan = async (data: { budget: string; education: string; language: string }) => {
    setIsLoading(true);
    setPlan(null);

    try {
      const { data: result, error } = await supabase.functions.invoke('generate-plan', {
        body: data,
      });

      if (error) {
        throw error;
      }

      if (result?.error) {
        throw new Error(result.error);
      }

      setPlan(result.plan);
      toast({
        title: '生成成功',
        description: '您的出国规划方案已生成',
      });
    } catch (error) {
      console.error('Error generating plan:', error);
      toast({
        title: '生成失败',
        description: error instanceof Error ? error.message : '请稍后重试',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Header */}
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <Globe className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">GlobalPath Agent</h1>
              <p className="text-sm text-muted-foreground">智能出国规划助理</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[calc(100vh-180px)]">
          {/* Left Panel - Form */}
          <div className="h-full">
            <PlanForm onGenerate={handleGeneratePlan} isLoading={isLoading} />
          </div>

          {/* Right Panel - AI Plan Display */}
          <div className="h-full">
            <PlanDisplay plan={plan} isLoading={isLoading} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;