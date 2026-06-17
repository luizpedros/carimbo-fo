import React from 'react'
import styles from './Field.module.css'

interface Props {
  label: string
  children: React.ReactNode
}

export const Field: React.FC<Props> = ({ label, children }) => (
  <div className={styles.field}>
    <label className={styles.label}>{label}</label>
    {children}
  </div>
)

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  children: React.ReactNode
}
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Input: React.FC<InputProps> = (props) => (
  <input className={styles.input} {...props} />
)

export const Select: React.FC<SelectProps> = ({ children, ...props }) => (
  <select className={styles.input} {...props}>{children}</select>
)

export const Textarea: React.FC<TextareaProps> = (props) => (
  <textarea className={styles.textarea} {...props} />
)

export const Row2: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className={styles.row2}>{children}</div>
)

export const Row3: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className={styles.row3}>{children}</div>
)

export const Section: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className={styles.section}>{children}</div>
)

export const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className={styles.sectionTitle}>{children}</div>
)
