import React from 'react';
import SynapseCover from './SynapseCover';
import ShrineCover from './ShrineCover';
import PortfolioCover from './PortfolioCover';

const covers = {
  synapse: SynapseCover,
  shrine: ShrineCover,
  portfolio: PortfolioCover,
};

// Picks a project's artwork by the `cover` name in its content entry.
const ProjectCover = ({ name, ...props }) => {
  const Cover = covers[name];
  return Cover ? <Cover {...props} /> : null;
};

export default ProjectCover;
