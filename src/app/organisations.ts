'use server'; // Indique que ce code s'exécute uniquement sur le serveur

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createOrganisation(formData: FormData) {
  const nom = formData.get('nom') as string;
  const slug = formData.get('slug') as string;

  try {
    const nouvelleOrga = await prisma.organisation.create({
      data: {
        nom: nom,
        slug: slug.toLowerCase().replace(/\s+/g, '-'), // Nettoyage du lien : "Ma Boite" -> "ma-boite"
      },
    });

    revalidatePath('/'); // Rafraîchit les données de la page
    return { success: true, data: nouvelleOrga };
  } catch (error) {
    return { success: false, error: "Ce lien est déjà utilisé ou une erreur est survenue." };
  }
}