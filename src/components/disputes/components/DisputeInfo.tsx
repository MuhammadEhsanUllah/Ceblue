
import React from 'react';
import { FileText, Info, Shield } from 'lucide-react';
import { Separator } from "@/components/ui/separator";

const DisputeInfo = () => {
  return (
    <div className="p-4 bg-gray-50">
      <h3 className="text-lg font-medium text-cebleu-purple-600 flex items-center mb-3">
        <Shield size={18} className="mr-2" /> Comment ça marche
      </h3>
      
      <ol className="space-y-3 pl-0 mb-4">
        <li className="flex items-start gap-2">
          <div className="flex-shrink-0 bg-cebleu-purple-100 text-cebleu-purple-600 rounded-full w-6 h-6 flex items-center justify-center">1</div>
          <p className="text-sm">Complétez le formulaire avec toutes les informations demandées</p>
        </li>
        <li className="flex items-start gap-2">
          <div className="flex-shrink-0 bg-cebleu-purple-100 text-cebleu-purple-600 rounded-full w-6 h-6 flex items-center justify-center">2</div>
          <p className="text-sm">Joignez les documents et preuves nécessaires à votre réclamation</p>
        </li>
        <li className="flex items-start gap-2">
          <div className="flex-shrink-0 bg-cebleu-purple-100 text-cebleu-purple-600 rounded-full w-6 h-6 flex items-center justify-center">3</div>
          <p className="text-sm">Notre équipe examine votre demande sous 48h ouvrées</p>
        </li>
        <li className="flex items-start gap-2">
          <div className="flex-shrink-0 bg-cebleu-purple-100 text-cebleu-purple-600 rounded-full w-6 h-6 flex items-center justify-center">4</div>
          <p className="text-sm">Vous recevrez une réponse par email avec les actions entreprises</p>
        </li>
      </ol>
      
      <Separator className="my-4" />
      
      <div className="flex flex-col gap-3">
        <h3 className="text-lg font-medium text-cebleu-purple-600 flex items-center">
          <FileText size={18} className="mr-2" /> Documents utiles
        </h3>
        <ul className="space-y-2 mb-4">
          <li>
            <a href="#" className="text-sm text-cebleu-purple-600 hover:underline flex items-center">
              <FileText size={14} className="mr-1" /> Politique de protection des acheteurs
            </a>
          </li>
          <li>
            <a href="#" className="text-sm text-cebleu-purple-600 hover:underline flex items-center">
              <FileText size={14} className="mr-1" /> Conditions générales de vente
            </a>
          </li>
          <li>
            <a href="#" className="text-sm text-cebleu-purple-600 hover:underline flex items-center">
              <FileText size={14} className="mr-1" /> Guide des remboursements
            </a>
          </li>
        </ul>
        
        <div className="bg-cebleu-purple-50 p-3 rounded-lg border border-cebleu-purple-100">
          <div className="flex items-center text-cebleu-purple-700">
            <Info size={16} className="mr-2 text-cebleu-purple-600" />
            <p className="text-sm font-medium">Besoin d'aide immédiate?</p>
          </div>
          <p className="text-xs text-cebleu-purple-600 mt-1">
            Contactez notre service client par téléphone au 01 23 45 67 89 (Lun-Ven, 9h-18h)
          </p>
        </div>
      </div>
    </div>
  );
};

export default DisputeInfo;
