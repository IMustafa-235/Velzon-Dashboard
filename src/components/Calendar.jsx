import * as React from 'react';
import dayjs from 'dayjs';

import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';

function BasicDateCalendar({value, setValue}) {

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
 <DateCalendar
  value={value}
  onChange={(newValue) => setValue(newValue)}
  sx={{
    backgroundColor: 'white',
    color: 'black',
    borderRadius: '7px',
    width: '280px',
    margin: '0',
    boxShadow: '0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)',
    height: '305px',
    position: 'absolute',
    top: '110%',
    left: '0',
    overflow: 'hidden',
  
    // Header
    '& .MuiPickersCalendarHeader-root': {
      backgroundColor: '#405189',
      color: '#fff',
      marginTop: '0px',
      padding: '10px 12px',
      marginBottom: "0px"
    },
  
    '& .MuiPickersCalendarHeader-label': {
      color: '#fff',
      fontSize: '18px',
      fontWeight: 'bold',
    },
  
    '& .MuiPickersArrowSwitcher-button': {
      color: '#fff',
    },
  
    '& .MuiPickersArrowSwitcher-root': {
      color: '#fff',
    },
  
    // Week Days
    '& .MuiDayCalendar-header': {
      backgroundColor: '#405189',
      paddingBottom: '6px',
    },
  
    '& .MuiDayCalendar-weekDayLabel': {
      color: '#fff',
      fontWeight: 600,
      height: '20px',
    },
  
    // Days
    '& .MuiPickersDay-root': {
      color: 'black',
      fontSize: '14px',
      borderRadius: '50%',
  
      '&:hover': {
        backgroundColor: '#e8ebf4',
      },
    },
  
    '& .Mui-selected': {
      backgroundColor: '#405189 !important',
      color: '#fff !important',
      fontWeight: 'bold',
    },
  
    '& .MuiPickersDay-today': {
      border: '1px solid #405189',
    },
  
    '& .MuiPickersDay-dayOutsideMonth': {
      color: '#cfcfcf',
    },
    '& .css-14yom7c-MuiSvgIcon-root-MuiPickersCalendarHeader-switchViewIcon': {
      color: 'white',
    },
  }}
/>
    </LocalizationProvider>
  );
}

export default BasicDateCalendar