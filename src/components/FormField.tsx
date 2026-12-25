import { useId, type ComponentProps } from 'react'

type FieldProps = { label: string; error?: string }

const control =
    'form-control w-full rounded-none border-b bg-transparent font-normal focus-visible:shadow-[0_1px] focus-visible:outline-transparent aria-invalid:border-error aria-invalid:shadow-error'

function useField({ label, error }: FieldProps) {
    const id = useId()
    const errorId = `${id}-error`

    return {
        controlProps: {
            id,
            'aria-invalid': Boolean(error),
            'aria-describedby': error && errorId,
        },
        labelElement: (
            <label htmlFor={id} className="font-medium">
                {label}
            </label>
        ),
        errorElement: error && (
            <p id={errorId} className="mt-1.5 text-sm text-error">
                {error}
            </p>
        ),
    }
}

export function InputField({ label, error, ...props }: FieldProps & ComponentProps<'input'>) {
    const { controlProps, labelElement, errorElement } = useField({ label, error })

    return (
        <div>
            {labelElement}
            <input className={control} {...controlProps} {...props} />
            {errorElement}
        </div>
    )
}

export function TextAreaField({ label, error, ...props }: FieldProps & ComponentProps<'textarea'>) {
    const { controlProps, labelElement, errorElement } = useField({ label, error })

    return (
        <div>
            {labelElement}
            <textarea className={`block resize-y ${control}`} {...controlProps} {...props} />
            {errorElement}
        </div>
    )
}
