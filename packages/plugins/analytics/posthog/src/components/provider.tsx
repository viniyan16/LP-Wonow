'use client';

import React from 'react';

import { MonitoringContext } from '@kit/monitoring-core';

import { PostHogClientMonitoringService } from '../client/posthog-client-monitoring.service';

const posthog = new PostHogClientMonitoringService();

export function PostHogProvider({ children }: React.PropsWithChildren) {
  return <MonitoringProvider>{children}</MonitoringProvider>;
}

function MonitoringProvider(props: React.PropsWithChildren) {
  return (
    <MonitoringContext.Provider value={posthog}>
      {props.children}
    </MonitoringContext.Provider>
  );
}
