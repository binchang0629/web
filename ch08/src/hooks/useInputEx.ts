import React, { useState } from "react";

type InputType = 'text' | 'checkbox' | 'radio';
interface UserInputProps<T> {
    initialValue: T;
    validateFn: (value: T) => string | undefined;
    type?: InputType;
}

export default function useInputEx<T>({ initialValue, validateFn, type = 'text' }: UserInputProps<T>) {
    const [value, setValue] = useState<T>(initialValue);
    const [errror, setError] = useState<string>('');
    const getChecckBoxValue = (e: React.ChangeEvent<HTMLInputElement>): T => {
        return Array.isArray(value) ? (
            e.target.checked ?
            [...value, e.target.value]
            : value.filter((item) => item !== e.target.value)
        ) as T
        : (e.target.checked as unknown as T)

    }
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue =
            type === 'checkbox' ? (getChecckBoxValue(e)) : (e.target.value as T);
                
        setValue(newValue);
        setError('');
    }
    const validate = (): boolean => {
        const validationError = validateFn(value);
        setError(validationError || '');
        return !validationError;
    }
    const reset = () => {
        setValue(initialValue);
        setError('');
    }
    return {
        value,
        errror,
        onChange,
        validate,
        reset,
    }
}