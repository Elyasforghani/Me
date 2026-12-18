import { createHash } from 'node:crypto'

const categories = ['Website','Online store','Web app','AI integration','Interactive experience','Other']
const attempts = new Map()
const fail = status => Response.json({sent:false},{status})

export async function POST(request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return fail(415)
  if (request.headers.get('sec-fetch-site') === 'cross-site') return fail(403)
  if (Number(request.headers.get('content-length')) > 8192) return fail(413)
  const body = await request.json().catch(()=>null)
  if (!body || typeof body !== 'object') return fail(400)
  const {type, goal, name, email, time='', budget=''} = body
  if (![name,email,time,budget].every(s=>typeof s==='string' && s.length<=90 && !/[\r\n]/.test(s))
    || !name.trim() || !/^[^\s@<>;,]+@[^\s@<>;,]+\.[^\s@<>;,]+$/.test(email)
    || typeof goal!=='string' || !goal.trim() || goal.length>400
    || typeof type!=='string' || !/^[0-5]$/.test(type)) return fail(400)

  const key = process.env.RESEND_API_KEY
  const from = process.env.RESEND_FROM
  if (!key || !from) return fail(503)

  // Per-instance guard. Configure the deployment proxy to overwrite forwarded addresses.
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'local'
  const now = Date.now()
  for (const [id,entry] of attempts) if (entry.until<=now) attempts.delete(id)
  const entry = attempts.get(ip) || { count:0, until:now+60000 }
  if (++entry.count>5 || attempts.size>=5000) return fail(429)
  attempts.set(ip,entry)

  const message = JSON.stringify({
    from, to:['elyasfgidev@gmail.com'], reply_to:email,
    subject:'Portfolio inquiry — '+categories[type],
    text:[name,email,'Project: '+categories[type],goal,'Timeline: '+(time||'Open'),'Budget: '+(budget||'Open')].join('\n')
  })
  try {
    const result = await fetch('https://api.resend.com/emails',{
      method:'POST', signal:AbortSignal.timeout(10000),
      headers:{Authorization:'Bearer '+key,'Content-Type':'application/json',
        'Idempotency-Key':createHash('sha256').update(message).digest('hex')},
      body:message
    })
    if (!result.ok || !(await result.json()).id) return fail(502)
    return Response.json({sent:true})
  } catch {
    return fail(502)
  }
}
