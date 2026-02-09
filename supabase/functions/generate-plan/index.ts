import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { budget, education, language } = await req.json();

    if (!budget || !education || !language) {
      return new Response(
        JSON.stringify({ error: '请提供完整的信息' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const apiKey = Deno.env.get('ALIYUN_API_KEY');
    if (!apiKey) {
      console.error('ALIYUN_API_KEY not configured');
      return new Response(
        JSON.stringify({ error: 'API 配置错误' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const prompt = `你是一名专业的出国留学规划顾问。请根据以下学生信息，为其制定详细的出国规划方案：

学生背景：
- 预算范围：${budget}
- 学历水平：${education}
- 语言水平：${language}

请提供以下内容的详细规划：
1. 推荐的目标国家和城市（至少3个选择，考虑预算和学历匹配度）
2. 适合的学校类型和排名范围
3. 专业选择建议（根据当前就业趋势）
4. 时间规划（准备阶段、申请阶段、行前准备）
5. 预算分配建议（学费、生活费、其他费用）
6. 语言准备建议和考试要求
7. 申请材料清单
8. 注意事项和风险提示

请用专业、详细且易于理解的方式呈现规划方案，使用中文回复。`;

    console.log('Calling Aliyun Bailian API...');
    
    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'qwen-max',
        input: {
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ]
        },
        parameters: {
          result_format: 'message',
          max_tokens: 2000,
          temperature: 0.7,
        }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Aliyun API error:', errorText);
      return new Response(
        JSON.stringify({ error: 'AI 服务调用失败，请检查 API Key 配置' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const data = await response.json();
    console.log('API response received');

    const aiContent = data.output?.choices?.[0]?.message?.content || data.output?.text || '无法生成规划方案';

    return new Response(
      JSON.stringify({ plan: aiContent }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({ error: error.message || '服务器错误' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});