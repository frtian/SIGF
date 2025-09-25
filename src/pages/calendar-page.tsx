import { Calendar } from "@/components/ui/calendar";
import { ptBR } from "react-day-picker/locale"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import DatePicker from "@/components/date-picker";


export default function CalendarPage() {
  return (
    <section className="w-full h-full flex flex-grow mx-auto flex-col bg-white">
      <header>
        <h2 className="text-3xl pt-4 font-bold text-center mb-3">
          Cadastrar Ocorrências
        </h2>
        <hr className="w-[80%] mx-auto mb-4" />
      </header>
      <div className="flex-grow flex items-center justify-center gap-6">
        <Card className="w-[40%]">
          <CardHeader>
            <CardTitle>Cadastrar Ocorrência</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2 mb-2">
              <Label htmlFor="ocorrencia">Ocorrência:</Label>
              <Input id="ocorrencia" />
            </div>
            <div className="flex flex-col gap-2 mb-2">
              <Label htmlFor="data-inicial">Data Inicial:</Label>
              <DatePicker />
            </div>
            <div className="flex flex-col gap-2 mb-2">
              <Label htmlFor="data-final">Data Final:</Label>
              <DatePicker/>
            </div>
          </CardContent>
        </Card>
        <div className="flex flex-col items-center text-xl">
          <p>Mês Anterior</p>
          <Calendar
            month={
              new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1)
            }
            locale={ptBR}
            captionLayout="dropdown"
            animate
            mode="range"
            fixedWeeks
            className="border rounded-md p-2 w-64 h-[21rem]"
          />
        </div>
        <div className="flex flex-col items-center text-xl">
          <p>Mês Atual</p>
          <Calendar
            locale={ptBR}
            animate
            fixedWeeks
            mode="multiple"
            captionLayout="dropdown"
            className="border rounded-md p-2 w-64 h-[21rem]"
          />
        </div>
      </div>
    </section>
  );
}
