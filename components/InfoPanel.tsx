
import React from 'react';
import { ProviderDetails } from '../constants';
import { InformationCircleIcon } from './icons/Icons';

interface InfoPanelProps {
  provider: ProviderDetails;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({ provider }) => {
  return (
    <div className="p-4 bg-gray-100/50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
      <h3 className="flex items-center gap-2 font-semibold text-gray-800 dark:text-gray-200">
        <InformationCircleIcon className="w-5 h-5" />
        Provider Info
      </h3>
      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
        {provider.freeTierInfo}
      </p>
    </div>
  );
};
