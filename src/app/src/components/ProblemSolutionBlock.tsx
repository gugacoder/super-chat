import { AlertCircle, CheckCircle } from 'lucide-react'

interface ProblemSolutionBlockProps {
  problem: string
  solution: string
}

export function ProblemSolutionBlock({ problem, solution }: ProblemSolutionBlockProps) {
  return (
    <div className="grid md:grid-cols-2 gap-8 my-16">
      {/* Problem */}
      <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-8 border-2 border-red-100 dark:border-red-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-red-500/10 dark:bg-red-500/20 rounded-xl">
            <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <h3 className="text-2xl font-bold text-red-900 dark:text-red-300">O Problema</h3>
        </div>
        <p className="text-lg text-red-800 dark:text-red-300 leading-relaxed">
          {problem}
        </p>
      </div>

      {/* Solution */}
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 border-2 border-green-100 dark:border-green-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-green-500/10 dark:bg-green-500/20 rounded-xl">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <h3 className="text-2xl font-bold text-green-900 dark:text-green-300">A Solução</h3>
        </div>
        <p className="text-lg text-green-800 dark:text-green-300 leading-relaxed">
          {solution}
        </p>
      </div>
    </div>
  )
}
