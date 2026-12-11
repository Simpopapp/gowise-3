import { useState } from 'react';
import { X } from 'lucide-react';

import { useFlightPlan } from '@/lib/flight-plan/store';
import { TOTAL_STEPS } from '@/lib/flight-plan/steps';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { Dossier } from './dossier';

/* Mobile <1024px: o dossiê vira barra compacta + bottom sheet (PRD D-12). */

export function MobileDossier() {
  const { activeStep, complete } = useFlightPlan();
  const [open, setOpen] = useState(false);
  const done = Math.min(activeStep + (complete ? 0 : 1), TOTAL_STEPS);

  return (
    <Drawer open={open} onOpenChange={setOpen} shouldScaleBackground>
      <DrawerTrigger
        onClick={() => setOpen(true)}
        className="glass-dark sticky top-20 z-30 mx-1 flex w-[calc(100%-0.5rem)] items-center justify-between gap-3 rounded-lg border border-hairline-dark px-4 py-3 text-left"
      >
        <span className="mono-label text-amber">Ver meu Plano ao vivo</span>
        <span className="data-mono text-sm text-on-dark">
          {String(done).padStart(2, '0')}/{String(TOTAL_STEPS).padStart(2, '0')}
        </span>
      </DrawerTrigger>
      <DrawerContent className="border-t border-hairline-dark bg-abyss">
        <div className="flex items-center justify-between gap-3 px-5 pt-1">
          <DrawerTitle className="sr-only">GoWise Flight Plan</DrawerTitle>
          <span className="mono-label text-muted-dark">Plano ao vivo</span>
          <DrawerClose
            onClick={() => setOpen(false)}
            aria-label="Fechar o plano"
            className="grid size-8 place-items-center rounded-full border border-hairline-dark text-muted-dark transition-colors hover:border-amber/60 hover:text-on-dark"
          >
            <X className="size-4" />
          </DrawerClose>
        </div>
        <DrawerDescription className="sr-only">
          Resumo do seu plano de voo sendo montado em tempo real.
        </DrawerDescription>
        <div className="max-h-[68vh] overflow-y-auto p-5">
          <Dossier embedded />
        </div>
        <div className="px-5 pb-5">
          <DrawerClose className="w-full rounded-full bg-amber px-5 py-3 text-sm font-bold text-abyss">
            Voltar ao chat
          </DrawerClose>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
