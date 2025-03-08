import { AstroAuth } from '../../server'

export const prerender = false

export async function GET(context) {
    return await AstroAuth().GET(context)
}

export async function POST(context) {
    return await AstroAuth().POST(context)
}
