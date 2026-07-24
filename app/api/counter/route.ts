import { NextResponse } from "next/server";

export async function GET(request: Request) {
    console.log({ method: request.method });

    return NextResponse.json({
        methos: 'GET',
        count: 100
    })
}

export async function POST(request: Request) {
    console.log({ method: request.method });

    return NextResponse.json({
        methos: 'POST',
        count: 100,
    })
}