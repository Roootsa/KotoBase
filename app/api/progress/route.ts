import { env } from 'cloudflare:workers'
import { handleProgress } from './service.mjs'
export const dynamic = 'force-dynamic'
export async function GET(req:Request){return handleProgress(req,env.DB)}
export async function POST(req:Request){return handleProgress(req,env.DB)}
