import fs from 'node:fs/promises'
import path from 'node:path'
import storageDirectoryPath from '../config/paths.js'

function getFullFolderPath(foldername) {
  return path.join(storageDirectoryPath, foldername)
}

export async function createFolder(foldername) {
  const fullFolderPath = getFullFolderPath(foldername)

  await fs.mkdir(fullFolderPath)
}

export async function getFolderContent(foldername) {
  const fullFolderPath = getFullFolderPath(foldername)

  return await fs.readdir(fullFolderPath)
}

export async function deleteFolder(foldername) {
  const fullFolderPath = getFullFolderPath(foldername)

  await fs.rm(fullFolderPath, { recursive: true, force: false })
}
