import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * @swagger
 * /api/organisations:
 * get:
 * description: Récupère la liste des organisations
 * responses:
 * 200:
 * description: Succès
 */
export async function GET() {
  const orgas = await prisma.organisation.findMany();
  return NextResponse.json(orgas);
}

/**
 * @swagger
 * /api/organisations:
 * post:
 * description: Crée une nouvelle organisation
 * responses:
 * 200:
 * description: Organisation créée
 */
export async function POST(request: Request) {
  const body = await request.json();
  try {
    const nouvelleOrga = await prisma.organisation.create({
      data: {
        nom: body.nom,
        slug: body.slug.toLowerCase().replace(/\s+/g, '-'),
      },
    });
    return NextResponse.json(nouvelleOrga);
  } catch (error) {
    return NextResponse.json({ error: "Erreur lors de la création" }, { status: 400 });
  }
}