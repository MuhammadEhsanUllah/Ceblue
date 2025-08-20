
import { z } from "zod";

const ALLOWED_FILE_TYPES = ["image/png", "image/jpeg", "application/pdf"];
const MAX_FILE_SIZE_MB = 3;

export const disputeFormSchema = z.object({
  sellerId: z.string().trim().min(3, {message: "L'identifiant vendeur est requis."}),
  productId: z.string().trim().min(3, {message: "L'identifiant produit est requis."}),
  subject: z.string().trim().min(5, {message: "Veuillez indiquer le sujet de la réclamation."}),
  description: z.string().trim().min(10, {message: "La description doit faire au moins 10 caractères."}),
  phone: z.string().regex(/^\d{10,}$/, { message: "Numéro téléphone requis, 10 chiffres min." }),
  email: z.string().email({ message: "Adresse email invalide." }),
  category: z.string().optional(),
  files: z
    .any()
    .refine(
      (val) => {
        if (!val) return true;
        if (val instanceof FileList) {
          for (let i = 0; i < val.length; i++) {
            const file = val[i];
            if (!ALLOWED_FILE_TYPES.includes(file.type)) return false;
            if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) return false;
          }
        }
        return true;
      },
      {
        message: "Types de fichiers autorisés: .png, .jpg, .pdf. Taille maximale: 3Mo par fichier.",
      }
    )
    .optional(),
  orderNumber: z.string().min(4, {message: "Le numéro de commande est obligatoire."}),
});

