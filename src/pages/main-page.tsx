import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RegisterLookup from "./register-lookup";
import CalendarPage from "./calendar-page";
import { CalendarIcon, ListPlusIcon, PrinterIcon } from "lucide-react";
import PrintPage from "./print-page";

export default function MainPage() {
  return (
    <main className="h-screen w-screen flex flex-col">
      <header className="text-center bg-primary text-white p-4 shadow-2xl">
        <h1>SIGF - Sistema de Integrado de Gerenciamento de Frequências</h1>
      </header>
      <section className="flex-grow p-2">
        <div className="h-full w-full">
          <Tabs defaultValue="register/lookup" className="w-full">
            <TabsList>
              <TabsTrigger value="register/lookup" className="text-xl"><ListPlusIcon/> Pessoas</TabsTrigger>
              <TabsTrigger value="occurrencies" className="text-xl"><CalendarIcon /> Ocorrências</TabsTrigger>
              <TabsTrigger value="print" className="text-xl"><PrinterIcon /> Imprimir</TabsTrigger>
            </TabsList>
            <TabsContent value="register/lookup">
              <RegisterLookup />
            </TabsContent>
            <TabsContent value="occurrencies">
              <CalendarPage />
            </TabsContent>
            <TabsContent value="print">
              <PrintPage />
            </TabsContent>
          </Tabs>
        </div>
      </section>
      <footer className="text-end bg-gray-200 text-gray-600 shadow-inner">
        <p>© 2025 Samuel Araújo. Todos os direitos reservados.</p>
      </footer>
    </main>
  );
}
