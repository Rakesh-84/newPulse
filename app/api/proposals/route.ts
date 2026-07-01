import prisma from "../../../lib/prisma";

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export async function GET() {
    const Proposals = await prisma.proposal.findMany({
        orderBy: { sentAt: "desc" }
    });
    return NextResponse.json(Proposals);
}

const proposalSchema = z.object({
    jobTitle: z.string().min(2),
    jobUrl: z.url().optional(),
    connectsSpent: z.number().int().nonnegative().optional(),
    clientId: z.uuid().optional()
});

export async function POST(req: NextRequest) {
 
        const body = await req.json();
        const parsedData = proposalSchema.safeParse(body);

        if (!parsedData.success) {
            return NextResponse.json({ error: "Invalid data" }, { status: 400 });
        }

       const newProposal = await prisma.proposal.create({ data :{ ...parsedData.data } });
       return NextResponse.json(newProposal, { status: 201 });
    }

