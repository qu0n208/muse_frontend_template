import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

import { FormField } from '@/components/form-field'
import { useToast } from '@/components/toast-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

import { useCreateItem } from './api'
import { itemInputSchema, type ItemInput } from './schema'

type ItemFormProps = {
  onCreated?: () => void
}

/** Sample form: React Hook Form + Zod validation + mutation submit state. */
export function ItemForm({ onCreated }: ItemFormProps) {
  const createItem = useCreateItem()
  const { toast } = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ItemInput>({
    resolver: zodResolver(itemInputSchema),
    defaultValues: { title: '', description: '' },
  })

  const onSubmit = handleSubmit(async (values) => {
    try {
      await createItem.mutateAsync(values)
    } catch {
      // Failure is shown via createItem.isError below; swallow here so it
      // does not become an unhandled promise rejection.
      return
    }
    reset()
    toast('Item saved.')
    onCreated?.()
  })

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-4">
      <FormField id="title" label="Title" error={errors.title?.message}>
        <Input
          id="title"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'title-error' : undefined}
          {...register('title')}
        />
      </FormField>
      <FormField
        id="description"
        label="Description"
        error={errors.description?.message}
      >
        <Input
          id="description"
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? 'description-error' : undefined}
          {...register('description')}
        />
      </FormField>
      {createItem.isError ? (
        <p role="alert" className="text-sm text-destructive">
          Failed to save. Please try again.
        </p>
      ) : null}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving…' : 'Save'}
      </Button>
    </form>
  )
}
