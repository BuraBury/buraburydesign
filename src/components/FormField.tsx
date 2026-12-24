import { useId, type ComponentProps } from 'react'

type FieldProps = { label: string; error?: string }

const control =
    'min-h-12.5 w-full rounded-none border-b bg-transparent py-3 font-normal aria-invalid:border-error'

function useField({ label, error }: FieldProps) {
    const id = useId()
    const errorId = `${id}-error`

    return {
        controlProps: {
            id,
            'aria-invalid': Boolean(error),
            'aria-describedby': error && errorId,
        },
        labelAndError: (
            <>
                <label htmlFor={id} className="font-medium">
                    {label}
                </label>
                {error && (
                    <p id={errorId} className="text-sm text-error">
                        {error}
                    </p>
                )}
            </>
        ),
    }
}

export function InputField({ label, error, ...props }: FieldProps & ComponentProps<'input'>) {
    const { controlProps, labelAndError } = useField({ label, error })

    return (
        <div>
            {labelAndError}
            <input className={control} {...controlProps} {...props} />
        </div>
    )
}

export function TextAreaField({ label, error, ...props }: FieldProps & ComponentProps<'textarea'>) {
    const { controlProps, labelAndError } = useField({ label, error })

    return (
        <div>
            {labelAndError}
            <textarea className={`block resize-y ${control}`} {...controlProps} {...props} />
        </div>
    )
}
