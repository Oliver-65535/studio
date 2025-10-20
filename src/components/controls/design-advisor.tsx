'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Bot, Loader2, Sparkles } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { getDesignAdvice } from '@/app/actions'
import { useToast } from '@/hooks/use-toast'

const formSchema = z.object({
  layoutDescription: z.string().min(10, 'Please describe your layout in more detail.'),
  selectedItems: z.string().min(3, 'Please list at least one item.'),
  userPreferences: z.string().min(5, 'Please describe your preferences.'),
})

export default function DesignAdvisor() {
  const [suggestion, setSuggestion] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      layoutDescription: 'A 20x15ft living room with a large window on one side and a fireplace on the other.',
      selectedItems: 'A gray L-shaped sofa, a circular wooden coffee table, and a tall floor lamp.',
      userPreferences: 'Modern, minimalist, and cozy.',
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    setSuggestion(null)
    try {
      const result = await getDesignAdvice(values)
      if (result && result.suggestions) {
        setSuggestion(result.suggestions)
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not get design advice. The AI might be busy.',
        })
      }
    } catch (error) {
      console.error(error)
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An unexpected error occurred. Please check the console.',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Get AI-powered suggestions to improve your design based on your current layout.
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="layoutDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Layout</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., A 20x15ft living room..." {...field} rows={3} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="selectedItems"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Items</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., Grey sofa, wooden table..." {...field} rows={3} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="userPreferences"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-xs">Preferences</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., I like warm colors..." {...field} rows={2}/>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Get Advice
          </Button>
        </form>
      </Form>
      {suggestion && (
        <Card className="bg-background">
          <CardHeader className="p-4">
            <CardTitle className="text-base flex items-center gap-2">
                <Bot className="w-5 h-5 text-primary" />
                AI Suggestion
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            <p className="text-sm text-foreground/80 whitespace-pre-wrap">{suggestion}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
