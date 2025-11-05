import PropTypes from 'prop-types';

import React from 'react';

type ApplyWrapperProps = {
    when: boolean;
    wrapper: (children: React.ReactNode) => React.ReactNode;
    children: React.ReactNode;
};

function ApplyWrapper({ when, wrapper, children }: ApplyWrapperProps) {
    return when ? wrapper(children) : <>{children}</>;
}

ApplyWrapper.propTypes = {
    when: PropTypes.bool,
    wrapper: PropTypes.func,
    children: PropTypes.node,
}

export { ApplyWrapper }
