// @TASK T0.1 - 유틸리티 함수 모듈
// @SPEC docs/planning/00-contract.md

// 재사용 가능한 헬퍼 함수들이 추가될 예정
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}
