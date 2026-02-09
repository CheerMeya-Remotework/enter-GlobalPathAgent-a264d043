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

    // 构建详细的提示词
    const prompt = `你是一名资深的国际教育咨询顾问，拥有10年以上的留学规划经验。请根据以下学生的详细信息，为其制定一份精准、可操作的出国留学规划方案。

【学生档案】
- 目标国家：${targetCountry}
- 当前学历：${education}
- 目标专业：${major}
- GPA/成绩：${gpa}
- 语言成绩：${language}
- 年度预算：${budget}人民币
- 申请时间：${applyTime}
${background ? `- 其他背景：${background}` : ''}

【重要要求】
请务必提供具体、可操作的信息，包括：

1. **目标院校推荐**（必须包含具体学校名称）
   - 推荐3-5所具体院校，包括学校全称、QS/US News排名
   - 说明每所学校的录取要求（GPA、语言成绩、其他条件）
   - 分析该学生被录取的可能性
   - 标注冲刺/匹配/保底档次

2. **专业方向分析**
   - 具体的专业名称和课程设置
   - 该专业的就业前景和平均薪资
   - 结合学生背景的匹配度分析

3. **详细费用预算**（单位：人民币）
   - 学费：具体数字范围
   - 生活费：具体数字（住宿、饮食、交通等分项）
   - 其他费用：签证、保险、机票等
   - 总计年度花费
   - 是否符合学生预算，如不符合请说明

4. **时间规划表**（具体到月份）
   - 从现在到入学的详细时间线
   - 每个阶段的具体任务清单
   - 重要截止日期提醒

5. **语言考试规划**
   - 目标分数要求
   - 备考建议和时间安排
   - 如已有成绩，评估是否需要刷分

6. **申请材料清单**
   - 列出所有需要准备的材料
   - 每项材料的准备要点
   - 材料准备的优先级

7. **提升建议**
   - 根据学生当前背景，指出可以提升的具体方向
   - 给出实际可行的行动建议

8. **风险评估**
   - 当前申请的主要风险点
   - 应对策略和备选方案

请用专业但易懂的语言呈现，使用 Markdown 格式，包含标题、列表、加粗等格式化元素。确保所有建议都是基于2026年最新的留学政策和数据。`;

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
              content: '你是一名专业的留学规划顾问，擅长提供精准、具体、可操作的留学建议。你的建议必须包含具体的学校名称、准确的费用数字、详细的时间节点。'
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
          temperature: 0.3,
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