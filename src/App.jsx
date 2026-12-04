
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import UsersTable from "./features/users/UsersTable";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function MembersDirectory() {
  return (
    <main className="min-h-screen bg-[#F3E9DC] px-2 py-3 sm:px-3 sm:py-4 lg:px-4">
      <div className="mx-auto max-w-full">

        {/* Page Header */}
        <header className="relative mb-4 overflow-hidden rounded-2xl border border-[#6B503E] bg-gradient-to-br from-[#493326] via-[#604633] to-[#806047] px-5 py-6 sm:px-8 sm:py-7">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#E9D8C5]/10" />
          <div className="absolute -bottom-24 right-40 h-56 w-56 rounded-full bg-[#C5D3C3]/10" />

          <div className="relative z-10">
            <span className="inline-flex rounded-full border border-[#E9D8C5]/30 bg-[#E9D8C5]/10 px-4 py-2 text-sm font-semibold uppercase tracking-widest text-[#E9D8C5]">
              Members Management
            </span>

            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#FFFCF8] sm:text-5xl lg:text-6xl">
              Members Directory
            </h1>

            <p className="mt-3 max-w-3xl text-base leading-7 text-[#F3E9DC] sm:text-lg">
              A simple and organized space to explore, search, filter, and
              manage member information.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <span className="h-1 w-12 rounded-full bg-[#C5D3C3]" />
              <span className="text-sm font-semibold tracking-wide text-[#E9D8C5]">
                MEMBER INFORMATION AT A GLANCE
              </span>
            </div>
          </div>
        </header>

        {/* Members Table */}
        <section className="overflow-hidden rounded-xl border border-[#E9DED1] bg-[#FFFCF8] shadow-lg shadow-[#493326]/5">
          <div className="border-b border-[#E9DED1] px-4 py-4 sm:px-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-[#493326]">
                  All Members
                </h2>

                <p className="mt-1 text-base text-[#806F60]">
                  Browse member records and customize your results.
                </p>
              </div>

              <span className="w-fit rounded-full bg-[#E8F0E8] px-4 py-2 text-sm font-semibold text-[#527761]">
                Members Overview
              </span>
            </div>
          </div>

          <div className="p-3 sm:p-4">
            <UsersTable />
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-4 border-t border-[#E0D3C5] pt-3 text-center">
          <p className="text-base font-semibold text-[#493326]">
            Members Directory
          </p>
          <p className="mt-1 text-sm text-[#8B7765]">
            Powered by DummyJSON API
          </p>
        </footer>

      </div>
    </main>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <MembersDirectory />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
