'use client';

import React, {useState} from 'react'
import {Eye, EyeOff} from 'lucide-react'
import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import {cn} from "@/lib/utils";

const InputField = ({ name, label, placeholder, type = "text", register, error, validation, disabled, value }: FormInputProps) => {
    const [visible, setVisible] = useState(false)
    const isPassword = type === 'password'

    return (
        <div className="space-y-2">
            <Label htmlFor={name} className="form-label">
                {label}
            </Label>
            <div className="relative">
                <Input
                    type={isPassword && visible ? 'text' : type}
                    id={name}
                    placeholder={placeholder}
                    disabled={disabled}
                    value={value}
                    className={cn('form-input', { 'opacity-50 cursor-not-allowed': disabled, 'pr-12': isPassword })}
                    {...register(name, validation)}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setVisible((v) => !v)}
                        aria-label={visible ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-accent-400 transition-colors cursor-pointer"
                    >
                        {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                )}
            </div>
            {error && <p className="text-sm text-rose-400 animate-fade-in">{error.message}</p>}
        </div>
    )
}
export default InputField
