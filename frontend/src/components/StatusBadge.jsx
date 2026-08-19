import React from 'react';

const StatusBadge = ({ status }) => {
  let bgColor = 'bg-gray-100 text-gray-800';
  
  if (status === 'Pending') bgColor = 'bg-yellow-100 text-yellow-800';
  else if (status === 'Shortlisted') bgColor = 'bg-blue-100 text-blue-800';
  else if (status === 'Selected') bgColor = 'bg-green-100 text-green-800';
  else if (status === 'Rejected') bgColor = 'bg-red-100 text-red-800';

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${bgColor}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
