import styled, { css } from 'styled-components';
import { Link } from 'react-router-dom';

// One button, three elements: a router link, a plain anchor and a real button.
// `$variant` is 'primary' (the one main action on a page) or 'secondary'.
const variants = {
  primary: css`
    color: ${({ theme }) => theme.color.onAccent};
    background: linear-gradient(
      100deg,
      ${({ theme }) => theme.color.body} 0%,
      ${({ theme }) => theme.color.mind} 58%,
      ${({ theme }) => theme.color.gold} 100%
    );
    background-size: 140% 100%;
    background-position: 0% 50%;
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.28),
      0 10px 30px -14px rgba(${({ theme }) => theme.rgb.mind}, 0.75);

    &:hover:not(:disabled) {
      background-position: 100% 50%;
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.28),
        0 14px 36px -12px rgba(${({ theme }) => theme.rgb.mind}, 0.9);
    }
  `,
  secondary: css`
    color: ${({ theme }) => theme.color.text};
    background: rgba(${({ theme }) => theme.rgb.text}, 0.03);
    border: 1px solid ${({ theme }) => theme.color.lineStrong};

    &:hover:not(:disabled) {
      background: rgba(${({ theme }) => theme.rgb.text}, 0.07);
      border-color: rgba(${({ theme }) => theme.rgb.gold}, 0.7);
    }
  `,
};

export const buttonStyles = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 48px;
  padding: 0 22px;
  border: 0;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 0.95rem;
  font-weight: 500;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition:
    transform 240ms ${({ theme }) => theme.ease.out},
    box-shadow 240ms ${({ theme }) => theme.ease.out},
    background-position 420ms ${({ theme }) => theme.ease.out},
    background-color 240ms ${({ theme }) => theme.ease.out},
    border-color 240ms ${({ theme }) => theme.ease.out};

  svg {
    flex-shrink: 0;
    font-size: 1.05em;
    transition: transform 240ms ${({ theme }) => theme.ease.out};
  }

  &:hover:not(:disabled) {
    transform: translateY(-2px);
  }

  &:active:not(:disabled) {
    transform: translateY(0) scale(0.98);
  }

  &:disabled {
    cursor: wait;
    opacity: 0.7;
  }

  ${({ $variant = 'primary' }) => variants[$variant]}
`;

export const Button = styled.button`
  ${buttonStyles}
`;

export const ButtonLink = styled(Link)`
  ${buttonStyles}
`;

export const ButtonAnchor = styled.a`
  ${buttonStyles}
`;
