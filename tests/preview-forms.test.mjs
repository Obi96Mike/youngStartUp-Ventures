import test from 'node:test';
import assert from 'node:assert/strict';
import { handlePreviewLead, SPEAKER_CATEGORIES, validateLead } from '../preview/form-handler.mjs';
import { validateLead as validateSourceLead } from '../astro-source/src/lib/leads.ts';

const origin='https://ysv-preview.example';
function payload(kind='contact',overrides={}) {
  const intent={contact:'general',sponsor:'sponsorship',investor:'investor-participation',speaker:'speaking',updates:'general',newsletter:'newsletter'}[kind];
  return {kind,name:'Preview Tester',email:'preview@example.invalid',organization:['sponsor','speaker'].includes(kind)?'Example Test Company':'',event:'general',intent,message:'This is a fictional preview test message.',investorType:kind==='investor'?'angel':'',marketingPermission:false,subscriptionPermission:['updates','newsletter'].includes(kind),sourcePath:'/contact-us/',requestId:crypto.randomUUID(),website:'',...(kind==='speaker'?{firstName:'Preview',lastName:'Speaker',jobTitle:'Partner',companyUrl:'https://company.example.invalid',category:'Investor',speakingExperience:'A fictional workshop presentation.',linkedInProfile:'',bio:'',topicSuggestions:''}:{}),...overrides};
}
function request(data,headers={}) {
  return new Request(`${origin}/api/leads/`,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json',Accept:'application/json',...headers},body:JSON.stringify(data)});
}

test('all six form kinds pass with an explicit no-storage/no-delivery test response',async()=>{
  for (const kind of ['contact','sponsor','investor','speaker','updates','newsletter']) {
    const response=await handlePreviewLead(request(payload(kind)));
    assert.equal(response.status,200);
    const result=await response.json();
    assert.equal(result.message,'Preview test passed. Nothing was saved or sent to YSV.');
    assert.equal(result.ok,true);
    assert.equal(result.stored,false);
    assert.equal(result.delivered,false);
    assert.match(result.receipt,/^PREVIEW-[0-9a-f-]+$/);
    assert.equal(response.headers.get('cache-control'),'no-store');
  }
});

test('source and preview validators preserve every speaking application detail consistently',()=>{
  const input=payload('speaker',{name:undefined,firstName:' Preview ',lastName:' Speaker ',jobTitle:' Partner ',linkedInProfile:'https://www.linkedin.com/in/fictional-speaker',bio:'A fictional biography.',topicSuggestions:'Seed investing',sourcePath:'/investors/'});
  for (const category of SPEAKER_CATEGORIES) {
    const candidate={...input,category};
    const result=validateLead(candidate);
    assert.deepEqual(result,validateSourceLead(candidate));
    assert.ok(result.value);
    assert.equal(result.value.firstName,'Preview');
    assert.equal(result.value.lastName,'Speaker');
    assert.equal(result.value.jobTitle,'Partner');
    assert.equal(result.value.companyUrl,input.companyUrl);
    assert.equal(result.value.category,category);
    assert.equal(result.value.linkedInProfile,input.linkedInProfile);
    assert.equal(result.value.speakingExperience,input.speakingExperience);
    assert.equal(result.value.bio,input.bio);
    assert.equal(result.value.topicSuggestions,input.topicSuggestions);
  }
});

test('preview validates all eight mandatory speaking fields and optional fields without outbound requests',async()=>{
  const previous=globalThis.fetch;
  globalThis.fetch=async()=>{throw new Error('Speaking application preview must not send information.');};
  try {
    const input=payload('speaker');
    for (const key of ['firstName','lastName','jobTitle','email','organization','companyUrl','category','speakingExperience']) {
      const candidate={...input,[key]:''};
      assert.deepEqual(validateLead(candidate),validateSourceLead(candidate));
      const response=await handlePreviewLead(request(candidate));
      assert.equal(response.status,422,key);
      assert.ok((await response.json()).fieldErrors[key],key);
    }
    for (const changes of [{category:'unknown'},{linkedInProfile:'https://linkedin.com.invalid/in/example'},{jobTitle:[]},{bio:'x'.repeat(3001)},{topicSuggestions:'x'.repeat(501)}]) {
      const candidate={...input,...changes};
      assert.deepEqual(validateLead(candidate),validateSourceLead(candidate));
      assert.equal((await handlePreviewLead(request(candidate))).status,422);
    }
    const response=await handlePreviewLead(request(input));
    assert.equal(response.status,200);
    const result=await response.json();
    assert.equal(result.stored,false);
    assert.equal(result.delivered,false);
    assert.equal(result.message,'Preview test passed. Nothing was saved or sent to YSV.');
  } finally {globalThis.fetch=previous;}
});

test('expanded partnership fields match the source validator and still validate without delivery or storage',async()=>{
  const input=payload('sponsor',{name:undefined,firstName:' Test ',lastName:' Partner ',jobTitle:' Director ',phone:'+1 (212) 555-0100 ext. 12',companyUrl:'https://company.example.invalid',sourcePath:'/partners/'});
  const parsed=validateLead(input);
  assert.deepEqual(parsed,validateSourceLead(input));
  assert.ok(parsed.value);
  assert.equal(parsed.value.name,'Test Partner');
  assert.equal(parsed.value.firstName,'Test');
  assert.equal(parsed.value.lastName,'Partner');
  assert.equal(parsed.value.jobTitle,'Director');
  assert.equal(parsed.value.phone,input.phone);
  assert.equal(parsed.value.companyUrl,input.companyUrl);
  assert.equal(parsed.value.organization,input.organization);
  assert.equal(parsed.value.email,input.email);
  assert.equal(parsed.value.message,input.message);
  const previous=globalThis.fetch;
  globalThis.fetch=async()=>{throw new Error('Partnership preview must not send information.');};
  try {
    const response=await handlePreviewLead(request(input));
    assert.equal(response.status,200);
    const result=await response.json();
    assert.equal(result.stored,false);
    assert.equal(result.delivered,false);
    assert.equal(result.message,'Preview test passed. Nothing was saved or sent to YSV.');
  } finally {globalThis.fetch=previous;}
});

test('preview rejects incomplete partnership enquiries while retaining legacy sponsor support',async()=>{
  const input=payload('sponsor',{name:undefined,firstName:'Test',lastName:'Partner',jobTitle:'Director',phone:'+254 712 345678',companyUrl:'https://company.example.invalid',sourcePath:'/partners/'});
  for (const key of ['email','firstName','lastName','jobTitle','phone','organization','companyUrl','message']) {
    const candidate={...input,[key]:''};
    assert.deepEqual(validateLead(candidate),validateSourceLead(candidate));
    const response=await handlePreviewLead(request(candidate));
    assert.equal(response.status,422,key);
    assert.ok((await response.json()).fieldErrors[key],key);
  }
  for (const changes of [{phone:'call me'},{phone:[]},{phone:'1234567890123456'},{jobTitle:'x'.repeat(161)},{companyUrl:'javascript:alert(1)'}]) {
    const candidate={...input,...changes};
    assert.deepEqual(validateLead(candidate),validateSourceLead(candidate));
    assert.equal((await handlePreviewLead(request(candidate))).status,422);
  }
  const legacy=payload('sponsor');
  assert.deepEqual(validateLead(legacy),validateSourceLead(legacy));
  assert.equal((await handlePreviewLead(request(legacy))).status,200);
});

test('expanded contact details validate without sending or storing and preserve separate preferences',async()=>{
  const input=payload('contact',{name:undefined,firstName:' Test ',lastName:' Founder ',companyUrl:'https://company.example.invalid',organization:'Example Test Company',industry:'Digital Health',presentationInterest:true,marketingPermission:false});
  const parsed=validateLead(input);
  assert.deepEqual(parsed,validateSourceLead(input));
  assert.equal(parsed.value.name,'Test Founder');
  assert.equal(parsed.value.firstName,'Test');
  assert.equal(parsed.value.lastName,'Founder');
  assert.equal(parsed.value.companyUrl,input.companyUrl);
  assert.equal(parsed.value.industry,'Digital Health');
  assert.equal(parsed.value.presentationInterest,true);
  assert.equal(parsed.value.marketingPermission,false);
  assert.equal(parsed.value.subscriptionPermission,false);
  const response=await handlePreviewLead(request(input));
  assert.equal(response.status,200);
  const result=await response.json();
  assert.equal(result.stored,false);
  assert.equal(result.delivered,false);
  assert.equal(result.message,'Preview test passed. Nothing was saved or sent to YSV.');
});

test('preview and source agree on all contact industry choices and invalid new fields',()=>{
  const input=payload('contact',{name:undefined,firstName:'Test',lastName:'Founder',companyUrl:'https://company.example.invalid'});
  for (const industry of ['', 'AI','Cleantech','Digital Health','Fintech','Life Sciences/BioTech','Medtech','Tech']) {
    const candidate={...input,industry};
    const parsed=validateLead(candidate);
    assert.ok(parsed.value);
    assert.deepEqual(parsed,validateSourceLead(candidate));
  }
  for (const changes of [{firstName:''},{lastName:''},{firstName:[]},{companyUrl:''},{companyUrl:'javascript:alert(1)'},{companyUrl:'https://user:password@company.example.invalid'},{industry:'unsupported'},{industry:42},{presentationInterest:'yes'}]) {
    const candidate={...input,...changes};
    const parsed=validateLead(candidate);
    assert.equal(parsed.value,undefined);
    assert.ok(Object.keys(parsed.errors).length);
    assert.deepEqual(parsed,validateSourceLead(candidate));
  }
});

test('individual investors need a valid investor type but no organisation or marketing opt-in',()=>{
  assert.ok(validateLead(payload('investor',{organization:'',marketingPermission:false})).value);
  assert.ok(validateLead(payload('investor',{investorType:''})).errors.investorType);
  assert.ok(validateLead(payload('sponsor',{organization:''})).errors.organization);
});

test('subscription permission is required; past-event updates are rejected; nurturing alias is retained',async()=>{
  for (const kind of ['updates','newsletter']) {
    const response=await handlePreviewLead(request(payload(kind,{subscriptionPermission:false})));
    assert.equal(response.status,422);
    assert.ok((await response.json()).fieldErrors.subscriptionPermission);
  }
  assert.ok(validateLead(payload('updates',{event:'nyvs26'})).errors.event);
  assert.equal(validateLead(payload('updates',{intent:'venture-nurturing'})).value.intent,'nurturing');
});

test('validation rejects unsupported choices, hidden-field tampering and unsupported types',()=>{
  for (const changes of [{kind:'admin'},{event:'invented'},{intent:'invalid'},{sourcePath:'//outside.example/'},{requestId:'missing'},{website:'spam.example'},{email:'not-an-email'},{message:'short'},{name:5},{marketingPermission:'yes'}]) {
    assert.ok(Object.keys(validateLead(payload('contact',changes)).errors).length,JSON.stringify(changes));
  }
});

test('GET does not expose any records and advertises POST',async()=>{
  const response=await handlePreviewLead(new Request(`${origin}/api/leads/`));
  assert.equal(response.status,405);
  assert.equal(response.headers.get('allow'),'POST');
  assert.equal(response.headers.get('cache-control'),'no-store');
});

test('missing, mismatched or cross-site origins are rejected',async()=>{
  for (const headers of [{Origin:''},{Origin:'https://elsewhere.example'},{'Sec-Fetch-Site':'cross-site'}]) {
    assert.equal((await handlePreviewLead(request(payload(),headers))).status,403);
  }
});

test('payload size is bounded even without Content-Length',async()=>{
  assert.equal((await handlePreviewLead(request(payload(),{'Content-Length':'16385'}))).status,413);
  assert.equal((await handlePreviewLead(request(payload('contact',{message:'x'.repeat(17000)})))).status,413);
});

test('malformed JSON, unsupported MIME and duplicate native fields fail cleanly',async()=>{
  const malformed=new Request(`${origin}/api/leads/`,{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:'{broken'});
  assert.equal((await handlePreviewLead(malformed)).status,400);
  assert.equal((await handlePreviewLead(request(payload(),{'Content-Type':'text/plain'}))).status,415);
  const duplicate=new Request(`${origin}/api/leads/`,{method:'POST',headers:{Origin:origin,'Content-Type':'application/x-www-form-urlencoded'},body:'email=one%40example.invalid&email=two%40example.invalid'});
  assert.equal((await handlePreviewLead(duplicate)).status,400);
});

test('header and body references must agree without claiming persistence or deduplication',async()=>{
  const input=payload();
  assert.equal((await handlePreviewLead(request(input,{'Idempotency-Key':crypto.randomUUID()}))).status,409);
  const first=await (await handlePreviewLead(request(input,{'Idempotency-Key':input.requestId}))).json();
  const second=await (await handlePreviewLead(request(input,{'Idempotency-Key':input.requestId}))).json();
  assert.equal(first.stored,false);
  assert.equal(second.stored,false);
  assert.notEqual(first.receipt,second.receipt);
});

test('native form returns a dark accessible receipt without echoing entered details',async()=>{
  const input=payload('contact',{message:'Secret test sentence <script>alert(1)</script>'});
  const native=new Request(`${origin}/api/leads/`,{method:'POST',headers:{Origin:origin,'Content-Type':'application/x-www-form-urlencoded',Accept:'text/html'},body:new URLSearchParams(Object.entries(input).map(([key,value])=>[key,String(value)]))});
  const response=await handlePreviewLead(native);
  assert.equal(response.status,200);
  assert.match(response.headers.get('content-type'),/text\/html/);
  const html=await response.text();
  assert.match(html,/<h1>Preview test passed<\/h1>/);
  assert.match(html,/Nothing was saved or sent to YSV/);
  assert.ok(!html.includes(input.email));
  assert.ok(!html.includes(input.name));
  assert.ok(!html.includes(input.message));
  assert.match(html,/background:#111312/);
});

test('validation and success do not perform outbound fetches',async()=>{
  const previous=globalThis.fetch;
  globalThis.fetch=async()=>{throw new Error('Network calls are forbidden in preview validation.');};
  try {
    assert.equal((await handlePreviewLead(request(payload()))).status,200);
    assert.equal((await handlePreviewLead(request(payload('updates',{subscriptionPermission:false})))).status,422);
  } finally {globalThis.fetch=previous;}
});
