'use client'

import { useState, useEffect, useMemo } from 'react'
import DataTable from '@/components/admin/DataTable'
import { examResultsApi } from '@/lib/api'

interface StudentMarkRow {
  id: number | string
  studentName: string
  admissionNo: string
  class: string
  subject: string
  marks: number
  maxMarks?: number
  grade: string
  term?: string
}

function normalizeRow(raw: Record<string, unknown>, index: number): StudentMarkRow {
  const id = (raw.id ?? raw.examResultId ?? index) as number | string
  const studentName = (
    raw.studentName ??
    raw.student_name ??
    ([raw.firstName, raw.lastName].filter(Boolean).join(' ') || '-')
  ) as string
  const admissionNo = (raw.admissionNo ?? raw.admission_no ?? raw.admissionNumber ?? '-') as string
  const cls = (raw.class ?? raw.className ?? raw.class_name ?? raw.form ?? '-') as string
  const subject = (raw.subject ?? raw.subjectName ?? raw.subject_name ?? '-') as string
  const marks = Number(raw.marks ?? raw.score ?? raw.totalMarks ?? 0)
  const maxMarks = (raw.maxMarks ?? raw.max_marks ?? raw.outOf ?? 100) as number
  const grade = (raw.grade ?? raw.letterGrade ?? '-') as string
  const term = (raw.term ?? raw.termName ?? raw.term_name ?? '-') as string
  return { id, studentName, admissionNo, class: cls, subject, marks, maxMarks, grade, term }
}

export default function ResultsPage() {
  const [data, setData] = useState<StudentMarkRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    const fetchMarks = async () => {
      setLoading(true)
      setError(null)
      try {
        const response = await examResultsApi.list({ limit: 500 })
        if (cancelled) return
        const rawList = Array.isArray(response.data)
          ? response.data
          : Array.isArray((response.data as { results?: unknown[] })?.results)
            ? (response.data as { results: unknown[] }).results
            : Array.isArray((response.data as { items?: unknown[] })?.items)
              ? (response.data as { items: unknown[] }).items
              : []
        const rows = rawList.map((raw: Record<string, unknown>, i: number) =>
          normalizeRow(raw, i + 1)
        )
        setData(rows)
        if (!response.success && rows.length === 0) {
          setError((response as { message?: string }).message || 'API returned an error')
        }
      } catch (e: unknown) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'Failed to load student marks')
          setData([])
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchMarks()
    return () => { cancelled = true }
  }, [])

  const columns = useMemo(
    () => [
      { key: 'studentName', label: 'Student Name' },
      { key: 'admissionNo', label: 'Admission No.' },
      { key: 'class', label: 'Class' },
      { key: 'subject', label: 'Subject' },
      {
        key: 'marks',
        label: 'Marks',
        render: (item: StudentMarkRow) => <span className="fw-semibold">{item.marks}</span>,
      },
      {
        key: 'maxMarks',
        label: 'Out of',
        render: (item: StudentMarkRow) => item.maxMarks ?? 100,
      },
      {
        key: 'grade',
        label: 'Grade',
        render: (item: StudentMarkRow) => {
          const colors: Record<string, string> = {
            A: 'success', 'A-': 'success', 'B+': 'info', B: 'info',
            'B-': 'warning', C: 'warning', D: 'danger',
          }
          return (
            <span className={`badge bg-${colors[item.grade] || 'secondary'}`}>
              {item.grade}
            </span>
          )
        },
      },
      { key: 'term', label: 'Term' },
    ],
    []
  )

  if (error) {
    return (
      <div>
        <h2 className="mb-2" style={{ color: 'var(--heading-color)' }}>Enter Results</h2>
        <div className="alert alert-warning">
          {error}. Ensure the backend exposes <code>eduadmin/exam-results</code> with a <code>limit</code> param (e.g. 500).
        </div>
      </div>
    )
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1" style={{ color: 'var(--heading-color)' }}>Enter Results</h2>
          <p className="text-muted mb-0">
            Student marks from backend (up to 500 rows). Grid is virtualized to avoid freezing.
          </p>
        </div>
      </div>

      {!loading && data.length === 0 && (
        <div className="alert alert-info">
          No records from the backend. Configure <code>eduadmin/exam-results</code> to return student marks.
        </div>
      )}

      <DataTable
        data={data}
        columns={columns}
        loading={loading}
        keyField="id"
        pageSize={500}
      />
    </div>
  )
}
