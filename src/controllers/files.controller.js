import * as filesService from '../services/files.service.js'

export async function createFile(req, res, next) {
  const { filename, content } = req.body ?? {}

  if (
    typeof filename !== 'string' ||
    filename.trim().length === 0 ||
    filename.length > 255 ||
    typeof content !== 'string'
  ) {
    return res.status(400).json({
      success: false,
      message:
        'Filename must be a non-empty string and content must be a string',
    })
  }

  try {
    await filesService.createFile(filename, content)

    return res.status(201).json({
      success: true,
      message: 'File created successfully',
      filename: filename,
    })
  } catch (error) {
    if (error.code === 'EEXIST') {
      return res
        .status(409)
        .json({ success: false, message: 'File already exists' })
    }

    return next(error)
  }
}

export async function getFileContent(req, res, next) {
  const filename = req.params.filename

  if (
    typeof filename !== 'string' ||
    filename.trim().length === 0 ||
    filename.length > 255
  ) {
    return res.status(400).json({ success: false, message: 'Invalid filename' })
  }

  try {
    const fileContent = await filesService.getFileContent(filename)

    return res
      .status(200)
      .json({ success: true, filename: filename, content: fileContent })
  } catch (error) {
    if (error.code === 'ENOENT') /* Error NO ENTry*/ {
      return res.status(404).json({ success: false, message: 'File not found' })
    }

    return next(error)
  }
}

export async function deleteFile(req, res, next) {
  const filename = req.params.filename

  if (
    typeof filename !== 'string' ||
    filename.trim().length === 0 ||
    filename.length > 255
  ) {
    return res.status(400).json({ success: false, message: 'Invalid filename' })
  }

  try {
    await filesService.deleteFile(filename)

    return res
      .status(200)
      .json({ success: true, message: 'File deleted successfully' })
  } catch (error) {
    if (error.code === 'ENOENT') {
      return res
        .status(404)
        .json({ success: false, message: 'File does not exist' })
    }

    return next(error)
  }
}

export async function searchFilesByName(req, res, next) {
  const { name } = req.query ?? {}

  if (
    typeof name !== 'string' ||
    name.trim().length === 0 ||
    name.length > 255
  ) {
    return res
      .status(400)
      .json({ success: false, message: 'Invalid file name' })
  }

  try {
    const searchResult = await filesService.searchFilesByName(name)

    return res.status(200).json({ success: true, result: searchResult })
  } catch (error) {
    return next(error)
  }
}
