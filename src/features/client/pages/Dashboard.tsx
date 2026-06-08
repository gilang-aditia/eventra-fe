// @ts-nocheck
import { SectionCards } from '@/features/dashboard/components/SectionCards'
import { ChartAreaInteractive } from '@/features/dashboard/components/ChartAreaInteractive'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ClockIcon, CheckCircleIcon, FileTextIcon } from 'lucide-react'

interface Project {
  name: string
  status: string
  deadline: string
}

const recentProjects: Project[] = [
  { name: 'Website Redesign', status: 'In Progress', deadline: '2026-07-15' },
  { name: 'Mobile App v2', status: 'Completed', deadline: '2026-05-01' },
  { name: 'API Integration', status: 'In Progress', deadline: '2026-08-20' },
  { name: 'Dashboard Analytics', status: 'Review', deadline: '2026-06-30' },
]

const statusBadge: Record<string, string> = {
  'In Progress': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  Completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  Review: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
}

export default function ClientDashboard() {
  return (
    <div className="flex flex-1 flex-col">
        <div className="@container/main flex flex-1 flex-col gap-2">
          <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards />
            <div className="px-4 lg:px-6">
              <ChartAreaInteractive />
            </div>
            <div className="px-4 lg:px-6">
              <Card>
                <CardHeader>
                  <CardTitle>My Projects</CardTitle>
                  <CardDescription>Recent projects and their status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4">
                    {recentProjects.map((project) => (
                      <div
                        key={project.name}
                        className="flex items-center justify-between rounded-lg border p-4"
                      >
                        <div className="flex items-center gap-3">
                          <FileTextIcon className="size-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{project.name}</p>
                            <p className="flex items-center gap-1 text-sm text-muted-foreground">
                              <ClockIcon className="size-3" />
                              {project.deadline}
                            </p>
                          </div>
                        </div>
                        <Badge className={statusBadge[project.status] || ''}>
                          {project.status === 'Completed' && (
                            <CheckCircleIcon className="mr-1 size-3" />
                          )}
                          {project.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
    </div>
  )
}
