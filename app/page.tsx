"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronDown, ChevronUp, Dumbbell, Timer, RotateCcw, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import routineData from "@/data/routine.json"

interface Exercise {
  ejercicio: string
  series: number
  repeticiones?: string | number
  duracion?: string
  lado?: string
  peso_inicial?: string
  progresion?: string
  ejemplo?: string
  peso?: string
}

interface CompletedSets {
  [key: string]: boolean[]
}

interface ExpandedVideos {
  [key: string]: boolean
}

export default function GymRoutine() {
  const [completedSets, setCompletedSets] = useState<CompletedSets>({})
  const [expandedVideos, setExpandedVideos] = useState<ExpandedVideos>({})
  const [activeDay, setActiveDay] = useState("calentamiento")
  const { theme, setTheme } = useTheme()

  // Load completed sets from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("gym-completed-sets")
    if (saved) {
      setCompletedSets(JSON.parse(saved))
    }
  }, [])

  // Save completed sets to localStorage
  useEffect(() => {
    localStorage.setItem("gym-completed-sets", JSON.stringify(completedSets))
  }, [completedSets])

  const toggleSet = (exerciseKey: string, setIndex: number) => {
    setCompletedSets((prev) => {
      const current = prev[exerciseKey] || []
      const updated = [...current]
      updated[setIndex] = !updated[setIndex]
      return {
        ...prev,
        [exerciseKey]: updated,
      }
    })
  }

  const resetDay = (day: string) => {
    setCompletedSets((prev) => {
      const updated = { ...prev }
      Object.keys(updated).forEach((key) => {
        if (key.startsWith(day)) {
          delete updated[key]
        }
      })
      return updated
    })
  }

  const toggleVideo = (exerciseKey: string) => {
    setExpandedVideos((prev) => ({
      ...prev,
      [exerciseKey]: !prev[exerciseKey],
    }))
  }

  const getYouTubeEmbedUrl = (url: string) => {
    const regex =
      /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([^"&?/\s]{11})/
    const match = url.match(regex)
    return match ? `https://www.youtube.com/embed/${match[1]}` : null
  }

  const renderExercise = (exercise: Exercise, index: number, dayPrefix: string) => {
    const exerciseKey = `${dayPrefix}-${index}`
    const completed = completedSets[exerciseKey] || []
    const totalSets = exercise.series
    const completedCount = completed.filter(Boolean).length
    const isVideoExpanded = expandedVideos[exerciseKey] || false

    return (
      <Card key={exerciseKey} className="mb-4">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg font-semibold text-foreground">{exercise.ejercicio}</CardTitle>
              {exercise.lado && <p className="text-sm text-muted-foreground mt-1">Lado: {exercise.lado}</p>}
            </div>
            {exercise.ejemplo && (
              <Button variant="ghost" size="sm" className="ml-2 p-2" onClick={() => toggleVideo(exerciseKey)}>
                {isVideoExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2 text-sm">
              <Badge variant="secondary" className="flex items-center gap-1">
                <Dumbbell className="h-3 w-3" />
                {totalSets} series
              </Badge>
              {exercise.repeticiones && <Badge variant="outline">{exercise.repeticiones} reps</Badge>}
              {exercise.duracion && (
                <Badge variant="outline" className="flex items-center gap-1">
                  <Timer className="h-3 w-3" />
                  {exercise.duracion}
                </Badge>
              )}
            </div>

            {exercise.peso_inicial && (
              <p className="text-sm text-muted-foreground">
                <strong>Peso inicial:</strong> {exercise.peso_inicial}
              </p>
            )}
            {exercise.progresion && (
              <p className="text-sm text-muted-foreground">
                <strong>Progresión:</strong> {exercise.progresion}
              </p>
            )}
            {exercise.peso && (
              <p className="text-sm text-muted-foreground">
                <strong>Peso:</strong> {exercise.peso}
              </p>
            )}

            {exercise.ejemplo && isVideoExpanded && (
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <h4 className="text-sm font-medium mb-3">Video ejemplo:</h4>
                <div className="aspect-video w-full">
                  <iframe
                    src={getYouTubeEmbedUrl(exercise.ejemplo) || ""}
                    title={`Video ejemplo: ${exercise.ejercicio}`}
                    className="w-full h-full rounded-md"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">
                  Series completadas: {completedCount}/{totalSets}
                </span>
                <div className="h-2 bg-muted rounded-full w-20">
                  <div
                    className="h-2 bg-primary rounded-full transition-all duration-300"
                    style={{ width: `${(completedCount / totalSets) * 100}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: totalSets }, (_, setIndex) => (
                  <div key={setIndex} className="flex items-center space-x-2">
                    <Checkbox
                      id={`${exerciseKey}-${setIndex}`}
                      checked={completed[setIndex] || false}
                      onCheckedChange={() => toggleSet(exerciseKey, setIndex)}
                    />
                    <label
                      htmlFor={`${exerciseKey}-${setIndex}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Serie {setIndex + 1}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-2xl">
        <div className="text-center mb-6">
          <div className="flex justify-between items-center mb-4">
            <div></div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Mi Rutina de Gimnasio</h1>
          <p className="text-muted-foreground">Sigue tu progreso y marca las series completadas</p>
        </div>

        <Tabs value={activeDay} onValueChange={setActiveDay} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="calentamiento">Calentamiento</TabsTrigger>
            <TabsTrigger value="fuerza">Rutina Fuerza</TabsTrigger>
          </TabsList>

          <TabsContent value="calentamiento" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">Calentamiento Pre-Gimnasio</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => resetDay("calentamiento")}
                className="flex items-center gap-2"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 text-primary">Movilidad Dinámica</h3>
              {routineData.calentamiento_pre_gimnasio.movilidad_dinamica.map((exercise, index) =>
                renderExercise(exercise, index, "calentamiento-movilidad"),
              )}
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 text-primary">Activación Específica</h3>
              {routineData.calentamiento_pre_gimnasio.activacion_especifica.map((exercise, index) =>
                renderExercise(exercise, index, "calentamiento-activacion"),
              )}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Series de Aproximación</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {routineData.calentamiento_pre_gimnasio.series_aproximacion.map((serie, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                      <span className="font-medium">{serie.peso}</span>
                      <Badge variant="outline">{serie.repeticiones} reps</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fuerza" className="space-y-6">
            <Tabs defaultValue="martes" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="martes">Martes</TabsTrigger>
                <TabsTrigger value="viernes">Viernes</TabsTrigger>
                <TabsTrigger value="sabado">Sábado</TabsTrigger>
              </TabsList>

              {Object.entries(routineData.rutina_fuerza).map(([day, exercises]) => (
                <TabsContent key={day} value={day} className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-semibold capitalize">{day}</h2>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => resetDay(`fuerza-${day}`)}
                      className="flex items-center gap-2"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Reset
                    </Button>
                  </div>
                  {exercises.map((exercise, index) => renderExercise(exercise, index, `fuerza-${day}`))}
                </TabsContent>
              ))}
            </Tabs>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
