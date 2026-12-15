import path from 'node:path'
import { fileURLToPath } from 'node:url'

const currentFile = fileURLToPath(import.meta.url)
const currentDirectory = path.dirname(currentFile)

const storageDirectoryPath = path.resolve(currentDirectory, '../../storage')

export default storageDirectoryPath
