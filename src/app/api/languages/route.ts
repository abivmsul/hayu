import { NextResponse } from "next/server";
import { z } from "zod";
import { isAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

const language=z.object({
  name:z.string().trim().min(1).max(60),
  proficiency:z.string().trim().min(1).max(120),
  levelPercent:z.number().int().min(0).max(100),
});
const identity=z.object({id:z.string().min(1).max(100)});

async function mutate(request:Request){
  if(!await isAuthenticated())return NextResponse.json({error:"Sign in to edit languages."},{status:401});
  const body=await request.json().catch(()=>null);
  const id=identity.safeParse(body);
  const parsed=language.safeParse(body);
  try{
    if(request.method==="DELETE"&&id.success){
      await prisma.language.delete({where:id.data});
      return NextResponse.json({id:id.data.id});
    }
    if(request.method==="PATCH"&&id.success&&parsed.success){
      return NextResponse.json(await prisma.language.update({where:id.data,data:parsed.data}));
    }
    if(request.method==="POST"&&parsed.success){
      const last=await prisma.language.aggregate({_max:{sortOrder:true}});
      return NextResponse.json(await prisma.language.create({
        data:{...parsed.data,sortOrder:(last._max.sortOrder??0)+1}
      }),{status:201});
    }
    return NextResponse.json({error:"Check the language, proficiency and level."},{status:400});
  }catch(error){
    if(error instanceof Prisma.PrismaClientKnownRequestError && error.code==="P2002")
      return NextResponse.json({error:"That language already exists."},{status:409});
    return NextResponse.json({error:"Could not save language changes."},{status:500});
  }
}

export {mutate as POST,mutate as PATCH,mutate as DELETE};
