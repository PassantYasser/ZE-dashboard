import { Dialog } from '@mui/material'
import React from 'react'

function Add_customer({open , setOpen}) {
  return (
    <>
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: { borderRadius: '8px', overflow: 'hidden' },
      }}
    >

      sss
    </Dialog>
    </>
  )
}

export default Add_customer