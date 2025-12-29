'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { useLabelContext } from '@/context/LabelContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import Textarea from '@/components/ui/Textarea';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Label from '@/components/ui/Label';
import Badge from '@/components/ui/Badge';
import { Plus, X, Hash, Users, FileText } from 'lucide-react';

export default function ResidentForm() {
  const { labels, addLabel, removeLabel } = useLabelContext();
  const [apartmentNumber, setApartmentNumber] = useState('');
  const [namesText, setNamesText] = useState('');

  const handleAddLabel = () => {
    if (!apartmentNumber.trim()) {
      toast.error('Veuillez saisir un numéro d\'appartement');
      return;
    }

    // Validate max 4 names
    const nameLines = namesText.split('\n').filter(line => line.trim());
    if (nameLines.length > 4) {
      toast.error(`Maximum 4 noms par étiquette pour garantir une bonne lisibilité. Nombre de noms saisis : ${nameLines.length}`);
      return;
    }

    if (nameLines.length === 0) {
      toast.error('Veuillez saisir au moins un nom');
      return;
    }

    addLabel(apartmentNumber.trim().toUpperCase(), namesText);
    toast.success(`Étiquette ajoutée pour l'appartement ${apartmentNumber.trim().toUpperCase()}`);

    // Reset form
    setApartmentNumber('');
    setNamesText('');
  };

  return (
    <div className="space-y-6">
      {/* Add Label Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5 text-primary" />
            Ajouter une étiquette
          </CardTitle>
          <CardDescription>
            Créez une étiquette pour une boîte aux lettres
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Apartment Number */}
          <div className="space-y-2">
            <Label htmlFor="apartment-number">Numéro d'appartement</Label>
            <Input
              id="apartment-number"
              placeholder="Ex: B101, 208, 3A"
              value={apartmentNumber}
              onChange={(e) => setApartmentNumber(e.target.value.toUpperCase())}
              maxLength={10}
            />
          </div>

          {/* Resident Names */}
          <div className="space-y-2">
            <Label htmlFor="names">Noms des occupants (max 4)</Label>
            <Textarea
              id="names"
              placeholder="Jean Dupont&#10;Marie Dupont&#10;Pierre Martin"
              value={namesText}
              onChange={(e) => setNamesText(e.target.value)}
              rows={5}
              className="font-mono"
            />
            <p className="text-xs text-muted-foreground">
              Un nom par ligne • Maximum 4 noms pour une lisibilité optimale
            </p>
          </div>

          {/* Add Button */}
          <Button
            onClick={handleAddLabel}
            className="w-full"
            disabled={!apartmentNumber.trim()}
          >
            <Plus className="h-4 w-4" />
            Ajouter cette étiquette
          </Button>
        </CardContent>
      </Card>

      {/* Labels List */}
      {labels.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Étiquettes créées
              <Badge variant="secondary" className="ml-auto font-normal">
                {labels.length}
              </Badge>
            </CardTitle>
            <CardDescription>
              Gérez vos étiquettes avant de générer le PDF
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2.5">
              {labels.map((label, index) => (
                <div
                  key={label.id}
                  className="group flex items-start justify-between p-4 border border-border/50 rounded-lg bg-muted/20 hover:bg-muted/40 hover:border-border transition-all duration-200"
                >
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm mb-1.5 flex items-center gap-2">
                      <div className="flex items-center gap-1.5">
                        <Hash className="h-3.5 w-3.5 text-primary" />
                        <span className="text-primary">{label.apartment.number}</span>
                      </div>
                      <Badge variant="secondary" className="font-normal">
                        <Users className="h-3 w-3" />
                        {label.residents.length}
                      </Badge>
                    </div>
                    {label.residents.length > 0 ? (
                      <div className="text-sm text-muted-foreground space-y-0.5">
                        {label.residents.map((r, i) => (
                          <div key={i} className="truncate">{r.name}</div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground italic">
                        Aucun nom
                      </div>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeLabel(index)}
                    className="ml-3 opacity-70 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
