export type FileItem = {
    file: File,
    uploaded: "pending" | "loading" | "error" | "success";
}

export type Icons = {
    pending: React.ReactNode
    success: React.ReactNode
    error: React.ReactNode
    completed: React.ReactNode
    delete: React.ReactNode

    file: React.ReactNode
    image: React.ReactNode
    audio: React.ReactNode
    video: React.ReactNode
    pdf: React.ReactNode
    msWord: React.ReactNode
    msExcel: React.ReactNode
    msPowerpoint: React.ReactNode
}

export type Labels = {
  checkbox: string,
  drop: string,
  reset: string,
  select: string,
  upload: string,
  files: string,
  pending: string,
  loading: string,
  success: string,
  error: string,
}