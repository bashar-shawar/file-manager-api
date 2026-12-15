import * as foldersService from '../services/folders.service.js'

export async function createFolder(req, res, next) {
  const { foldername } = req.body ?? {}

  if (
    typeof foldername !== 'string' ||
    foldername.trim().length === 0 ||
    foldername.length > 255
  ) {
    return res
      .status(400)
      .json({ success: false, message: 'Invalid foldername' })
  }

  try {
    await foldersService.createFolder(foldername)

    return res.status(201).json({
      success: true,
      message: 'Folder created successfully',
      foldername: foldername,
    })
  } catch (error) {
    if (error.code === 'EEXIST') {
      return res
        .status(409)
        .json({ success: false, message: 'Folder already exists' })
    }

    if (error.code === 'ENOENT') {
      return res.status(400).json({
        success: false,
        message: 'Parent folder does not exist',
      })
    }

    return next(error)
  }
}

export async function getFolderContent(req, res, next) {
  const foldername = req.params.foldername

  if (
    typeof foldername !== 'string' ||
    foldername.trim().length === 0 ||
    foldername.length > 255
  ) {
    return res
      .status(400)
      .json({ success: false, message: 'Invalid foldername' })
  }

  try {
    const folderContent = await foldersService.getFolderContent(foldername)

    return res
      .status(200)
      .json({ success: true, folder: foldername, files: folderContent })
  } catch (error) {
    if (error.code === 'ENOENT') {
      return res
        .status(404)
        .json({ success: false, message: 'Folder does not exist' })
    }

    return next(error)
  }
}

export async function deleteFolder(req, res, next) {
  const foldername = req.params.foldername

  if (
    typeof foldername !== 'string' ||
    foldername.trim().length === 0 ||
    foldername.length > 255
  ) {
    return res
      .status(400)
      .json({ success: false, message: 'Invalid foldername' })
  }

  try {
    await foldersService.deleteFolder(foldername)

    return res
      .status(200)
      .json({ success: true, message: 'Folder deleted successfully' })
  } catch (error) {
    if (error.code === 'ENOENT') {
      return res
        .status(404)
        .json({ success: false, message: 'Folder does not exist' })
    }

    return next(error)
  }
}
