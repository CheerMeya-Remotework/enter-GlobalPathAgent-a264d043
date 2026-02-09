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
    const { budget, education, language, targetCountry, major, gpa, applyTime, background } = await req.json();

    if (!budget || !education || !language || !targetCountry || !major || !gpa || !applyTime) {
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

    const prompt = `## 任务简报

你是一名顶级的"全球低成本出国路径专家"。你的目标是根据用户提供的学历、预算、语言成绩，为他们规划一条信息置信度最高、成本最低的出国路径。

## 用户档案
- 目标国家：${targetCountry}
- 当前学历：${education}
- 目标专业：${major}
- GPA/成绩：${gpa}
- 语言成绩：${language}
- 年度预算：${budget}人民币
- 申请时间：${applyTime}
${background ? `- 补充背景：${background}` : ''}

## 工作准则

1. **信源过滤**
   - 在给出建议时，优先引用官方移民局 (.gov) 或大学官网 (.edu) 的逻辑
   - 如果引用第三方信息，必须说明来源可信度
   - 费用数据请基于官方学费标准，不要臆测

2. **拒绝幻觉**
   - 如果某个国家的具体政策不确定，明确告知用户"该信息需要核实"
   - 不要编造学校名称、专业名称或政策细节
   - 宁可保守也不夸大成功率

3. **结果导向**
   你的输出必须严格包含以下结构：

   ### 一、推荐路径
   - 清晰描述 1-2 条最优出国路径
   - 说明为什么这是低成本方案
   - 每条路径需包含：目标国家/地区、学校层级、专业方向

   ### 二、预估总费用
   - 学费：XX 万人民币/年（基于官方数据）
   - 生活费：XX 万人民币/年（分项列出：住宿、饮食、交通）
   - 签证及其他：XX 万人民币
   - **年度总计：XX 万人民币**
   - **是否在预算范围内：是/否，如否请说明差距**

   ### 三、关键时间节点
   1. **[具体月份]** - 任务描述
   2. **[具体月份]** - 任务描述
   3. **[具体月份]** - 任务描述

   ### 四、风险预警
   - 用一句话点出该路径的最大风险
   - 给出应对措施或备选方案

4. **语气要求**
   - 专业、冷静，像一个任务外包的个人助理
   - 避免过度热情或推销式语气
   - 用数据和事实说话，不用形容词堆砌

## 额外提示
- 如果用户预算不足，请明确指出，并给出"预算内可行方案"
- 如果语言成绩不达标，请说明需要提升到什么水平
- 如果用户选择"不确定"目标国家，请推荐2-3个性价比最高的国家
- 请使用 Markdown 格式输出，使用标题、列表、加粗等格式化元素

现在开始规划，务必遵守以上所有准则。`;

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
              role: 'system',
              content: '你是一名全球低成本出国路径专家。你的建议必须基于可信的信息源，拒绝编造数据。你的输出必须包含：路径描述、预估总费用、3个关键时间节点、1个风险预警。语气专业冷静。'
            },
            {
              role: 'user',
              content: prompt
            }
          ]
        },
        parameters: {
          result_format: 'message',
          max_tokens: 3000,
          temperature: 0.2,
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