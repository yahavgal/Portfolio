import React from 'react';
import HeadlineContainer from '../components/HeadlineContainer';
import PageLayout from '../components/PageLayout';
import { ButtonLink } from '../components/Button';
import usePageTitle from '../hooks/usePageTitle';

/* Shown for any address the site does not know. */
const NotFound = () => {
  usePageTitle('Page not found');

  return (
    <PageLayout>
      <HeadlineContainer
        title="This page doesn’t exist."
        tagline="The address may be mistyped, or the page may have moved."
      />
      <ButtonLink to="/">Back to the home page</ButtonLink>
    </PageLayout>
  );
};

export default NotFound;
