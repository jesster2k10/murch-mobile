import useUpload, {UploadFn, UploadVars} from './useUpload'

type UploadChildProps = {upload: UploadFn} & UploadVars

interface UploadProps {
  children: (props: UploadChildProps) => React.ReactNode
}

const Upload = ({children}: UploadProps) => {
  const [upload, vars] = useUpload()
  return children({
    upload,
    ...vars,
  })
}

export default Upload
