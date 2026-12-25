import DesignSwitch from "@/components/design-switch";
import ThemeControl from "@/components/theme-control";

export default function ClassicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="classic relative isolate min-h-screen overflow-x-clip bg-gray-50 text-gray-950 dark:bg-gray-900 dark:text-gray-50">
      <div className="absolute right-[11rem] top-[-6rem] -z-10 h-[31.25rem] w-[31.25rem] rounded-full bg-[#FBE2E3] blur-[10rem] sm:w-[68.75rem]" />
      <div className="absolute left-[-35rem] top-[-1rem] -z-10 h-[31.25rem] w-[50rem] rounded-full bg-[#DBD7FB] blur-[10rem] sm:w-[68.75rem] md:left-[-33rem] lg:left-[-28rem] xl:left-[-15rem] 2xl:left-[-5rem] dark:bg-[#676394]" />
      {children}
      <DesignSwitch
        to="v2"
        className="fixed bottom-5 right-[4.75rem] z-10 h-[3rem] min-w-[3rem] rounded-full border border-white bg-white text-sm font-medium shadow-2xl transition-all hover:scale-105 active:scale-100 md:px-4 dark:border-black/40 dark:bg-gray-950 print:hidden"
      />
      <ThemeControl />
    </div>
  );
}
