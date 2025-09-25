import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PlusIcon } from 'lucide-react';

export default function RegisterLookup() {
  return (
    <section className="w-full flex-grow bg-white">
      <h2 className="text-3xl pt-4 font-bold text-center mb-3">
        Registro e Consulta de Pessoas
      </h2>
      <hr className="w-[80%] mx-auto" />
      <Card className=" w-8/12 flex flex-col mx-auto mt-4">
        <CardContent className='flex-col gap-2 flex'>
            <div className="flex gap-2 text-lg flex-col sd:flex-row">
              <Label htmlFor="matricula" className="mt-4 ml-4">
                Matrícula
              </Label>
              <Input id="matricula" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="nome" className="mt-4 ml-4">
                Nome
              </Label>
              <Input id="nome" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="setor" className="mt-4 ml-4">
                Setor
              </Label>
              <div className='flex gap-4'>
                <Input id="setor" />
                <Button className='w-10'> <PlusIcon /></Button>
              </div>
            </div>
            <div className="flex flex-col gap-2 mb-2">
              <Label htmlFor="horario" className="mt-4 ml-4">
                Horário
              </Label>
              <Select name="horario">
                <SelectTrigger className='w-8/12'>
                  <SelectValue placeholder="Selecione o horário"/>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manha">Manhã - 8:00 às 13:00</SelectItem>
                  <SelectItem value="tarde">Tarde - 14:00 às 18:00</SelectItem>
                </SelectContent>
              </Select>
          </div>
          <Button className='text-xl p-5'>
            Salvar
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
