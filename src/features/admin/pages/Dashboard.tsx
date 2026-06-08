// @ts-nocheck
import { SectionCards } from '@/features/dashboard/components/SectionCards'
import { ChartAreaInteractive } from '@/features/dashboard/components/ChartAreaInteractive'
import { DataTable } from '@/features/dashboard/components/DataTable'
import data from '@/features/dashboard/data/data.json'

export default function AdminDashboard() {
  return (
    <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards />
            <div className="px-4 lg:px-6">
              <ChartAreaInteractive />
            </div>
            <DataTable data={data} />
          </div>
        </div>
    </div>
  )
}
