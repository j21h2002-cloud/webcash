// 기숙사 관리 시스템 - 정적 버전 (서버 없이 작동)

// 샘플 데이터
const sampleDormitories = [
    { id: 1, region: '서울', name: '금강학우정', room_type: '1룸(화1)', room_number: '101호', contract_company: '웹케시', contract_type: '전세', deposit: 50000000, monthly_rent: 0, contract_expiry: '2026-12-31', category: '남자', capacity: 2, status: 'active' },
    { id: 2, region: '서울', name: '금강학우정', room_type: '2룸(화1)', room_number: '201호', contract_company: '웹케시', contract_type: '월세', deposit: 10000000, monthly_rent: 800000, contract_expiry: '2026-06-30', category: '여자', capacity: 4, status: 'active' },
    { id: 3, region: '서울', name: '트리베카', room_type: '1룸(화1)', room_number: '305호', contract_company: '쿠콘', contract_type: '전세', deposit: 60000000, monthly_rent: 0, contract_expiry: '2027-03-15', category: '남자', capacity: 2, status: 'active' },
    { id: 4, region: '부산', name: '방앗래주스', room_type: '3룸(화2)', room_number: '501호', contract_company: '비즈플레이', contract_type: '월세', deposit: 15000000, monthly_rent: 1200000, contract_expiry: '2026-09-30', category: '캄보디아(남)', capacity: 6, status: 'active' },
    { id: 5, region: '부산', name: '지원더뷰', room_type: '2룸(화1)', room_number: '102호', contract_company: '비홈페이', contract_type: '전세', deposit: 45000000, monthly_rent: 0, contract_expiry: '2026-11-20', category: '여자', capacity: 3, status: 'active' },
];

const sampleResidents = [
    { id: 1, dormitory_id: 1, name: '김철수', department: '개발팀', check_in_date: '2024-01-15', check_out_date: '2026-01-14', salary_deduction: 500000, status: 'active' },
    { id: 2, dormitory_id: 2, name: '이영희', department: '영업팀', check_in_date: '2024-03-01', check_out_date: '2026-02-28', salary_deduction: 600000, status: 'active' },
    { id: 3, dormitory_id: 3, name: '박민수', department: '경영지원팀', check_in_date: '2024-06-01', check_out_date: '2026-05-31', salary_deduction: 550000, status: 'active' },
    { id: 4, dormitory_id: 4, name: 'Sokha', department: '개발팀', check_in_date: '2024-07-01', check_out_date: '2026-06-30', salary_deduction: 450000, status: 'active' },
    { id: 5, dormitory_id: 5, name: '최수진', department: '마케팅팀', check_in_date: '2024-09-01', check_out_date: '2026-08-31', salary_deduction: 520000, status: 'active' },
];

let dormitories = [...sampleDormitories];
let residents = [...sampleResidents];

// 필터 변수
let filterYear = null;
let filterMonth = null;

// 로그인 체크
function checkLogin() {
    const currentUser = sessionStorage.getItem('currentUser');
    if (!currentUser) {
        window.location.href = 'login.html';
        return false;
    }
    return JSON.parse(currentUser);
}

// 초기화
document.addEventListener('DOMContentLoaded', () => {
    // 로그인 체크
    const user = checkLogin();
    if (!user) return;
    
    // 사용자 정보 표시
    document.getElementById('sidebarUserName').textContent = user.username || '사용자';
    
    initializeEventListeners();
    switchView('dashboard');
    updateStatistics();
    
    // localStorage에서 데이터 불러오기
    loadDataFromStorage();
});

// 샘플 사용자 데이터
const sampleUsers = [
    { id: 1, username: 'admin', name: '관리자', role: 'admin', created_at: '2024-01-01', last_login: '2024-12-20' },
    { id: 2, username: 'user', name: '일반사용자', role: 'user', created_at: '2024-01-01', last_login: '2024-12-19' },
];

// 이벤트 리스너 초기화
function initializeEventListeners() {
    // 햄버거 메뉴 토글
    document.getElementById('hamburgerBtn').addEventListener('click', () => {
        document.getElementById('sidebar').classList.add('active');
    });
    
    document.getElementById('sidebarClose').addEventListener('click', () => {
        document.getElementById('sidebar').classList.remove('active');
    });
    
    document.getElementById('sidebarOverlay').addEventListener('click', () => {
        document.getElementById('sidebar').classList.remove('active');
    });
    
    // 네비게이션 아이템 클릭
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const view = item.dataset.view;
            switchView(view);
            document.getElementById('sidebar').classList.remove('active');
        });
    });
    
    document.getElementById('printBtn')?.addEventListener('click', () => window.print());
    document.getElementById('saveBtn')?.addEventListener('click', handleSave);
    document.getElementById('excelDownloadBtn')?.addEventListener('click', handleExcelDownload);
    
    // 필터 이벤트
    document.getElementById('filterBtn')?.addEventListener('click', handleFilter);
    document.getElementById('resetFilterBtn')?.addEventListener('click', resetFilter);
    
    // 필터 옵션 초기화
    initializeFilterOptions();
    
    // 추가 버튼
    document.getElementById('addDormitoryBtn')?.addEventListener('click', () => openDormitoryModal());
    document.getElementById('addResidentBtn')?.addEventListener('click', () => openResidentModal());
    document.getElementById('addUserBtn')?.addEventListener('click', () => openUserModal());
    
    // 모달 이벤트
    document.getElementById('dormitoryModalClose')?.addEventListener('click', closeDormitoryModal);
    document.getElementById('dormitoryCancelBtn')?.addEventListener('click', closeDormitoryModal);
    document.getElementById('dormitoryForm')?.addEventListener('submit', handleDormitorySubmit);
    
    document.getElementById('residentModalClose')?.addEventListener('click', closeResidentModal);
    document.getElementById('residentCancelBtn')?.addEventListener('click', closeResidentModal);
    document.getElementById('residentForm')?.addEventListener('submit', handleResidentSubmit);
    
    document.getElementById('userModalClose')?.addEventListener('click', closeUserModal);
    document.getElementById('userCancelBtn')?.addEventListener('click', closeUserModal);
    document.getElementById('userForm')?.addEventListener('submit', handleUserSubmit);
    
    // 백업 버튼
    document.getElementById('backupBtn')?.addEventListener('click', handleBackup);
    
    // 탭 버튼 이벤트
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            const section = btn.closest('section');
            
            // 같은 탭 메뉴 내의 다른 버튼 비활성화
            section.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // 탭 컨텐츠 전환
            section.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabId).classList.add('active');
            
            // 탭에 맞는 데이터 로드
            if (tabId === 'facilities-history') {
                renderHistoryTable();
            } else if (tabId === 'residents-history') {
                renderResidentsHistoryTable();
            }
        });
    });
}

// 뷰 전환
function switchView(view) {
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.dataset.view === view) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.remove('active');
    });
    
    switch(view) {
        case 'dashboard':
            document.getElementById('dashboardView').classList.add('active');
            updateStatistics();
            renderDashboardResidents();
            break;
        case 'facilities':
            document.getElementById('facilitiesView').classList.add('active');
            renderDormitoriesTable();
            break;
        case 'residents':
            document.getElementById('residentsView').classList.add('active');
            renderResidentsTable();
            break;
        case 'users':
            document.getElementById('usersView').classList.add('active');
            renderUsersTable();
            break;
        case 'upload':
            document.getElementById('uploadView').classList.add('active');
            break;
        case 'upload-template':
            document.getElementById('uploadTemplateView').classList.add('active');
            break;
        case 'backup':
            document.getElementById('backupView').classList.add('active');
            break;
        case 'restore':
            document.getElementById('restoreView').classList.add('active');
            break;
    }
}

// 통계 업데이트 (필터 적용)
function updateStatistics() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // 필터 기간 설정
    let filterStartDate = null;
    let filterEndDate = null;
    
    if (filterYear && filterMonth) {
        filterStartDate = new Date(filterYear, filterMonth - 1, 1);
        filterEndDate = new Date(filterYear, filterMonth, 0);
    } else if (filterYear) {
        filterStartDate = new Date(filterYear, 0, 1);
        filterEndDate = new Date(filterYear, 11, 31);
    }
    
    let activeResidents = residents;
    
    // 필터 적용
    if (filterStartDate && filterEndDate) {
        activeResidents = residents.filter(r => {
            const checkIn = new Date(r.check_in_date);
            const checkOut = new Date(r.check_out_date);
            return (checkIn <= filterEndDate && checkOut >= filterStartDate);
        });
    } else {
        activeResidents = residents.filter(r => {
            if (r.status !== 'active') return false;
            const checkOutDate = new Date(r.check_out_date);
            return checkOutDate >= today;
        });
    }
    
    const totalCapacity = dormitories.reduce((sum, d) => sum + (d.capacity || 0), 0);
    const emptySlots = totalCapacity - activeResidents.length;
    const occupancyRate = totalCapacity > 0 ? ((activeResidents.length / totalCapacity) * 100).toFixed(1) : 0;
    
    document.getElementById('statActiveResidents').textContent = activeResidents.length + '명';
    document.getElementById('statTotalCapacity').textContent = totalCapacity + '명';
    document.getElementById('statEmptySlots').textContent = emptySlots + '명';
    document.getElementById('statOccupancyRate').textContent = occupancyRate + '%';
    document.getElementById('statExpiringSoon').textContent = '0건';
    document.getElementById('statCheckoutSoon').textContent = '1명';
}

// 필터 옵션 초기화
function initializeFilterOptions() {
    const yearSelect = document.getElementById('filterYear');
    const monthSelect = document.getElementById('filterMonth');
    
    if (!yearSelect || !monthSelect) return;
    
    // 년도 옵션 (2020년 ~ 현재년도 + 1)
    const currentYear = new Date().getFullYear();
    yearSelect.innerHTML = '<option value="">전체</option>';
    for (let year = 2020; year <= currentYear + 1; year++) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year + '년';
        if (year === currentYear) option.selected = true;
        yearSelect.appendChild(option);
    }
    
    // 월 옵션
    monthSelect.innerHTML = '<option value="">전체</option>';
    for (let month = 1; month <= 12; month++) {
        const option = document.createElement('option');
        option.value = month;
        option.textContent = month + '월';
        if (month === new Date().getMonth() + 1) option.selected = true;
        monthSelect.appendChild(option);
    }
}

// 필터 적용
function handleFilter() {
    const year = document.getElementById('filterYear').value;
    const month = document.getElementById('filterMonth').value;
    
    filterYear = year ? parseInt(year) : null;
    filterMonth = month ? parseInt(month) : null;
    
    // 필터 정보 표시
    const filterText = document.getElementById('currentFilterText');
    if (filterYear && filterMonth) {
        filterText.textContent = `${filterYear}년 ${filterMonth}월 기준으로 표시됩니다`;
    } else if (filterYear) {
        filterText.textContent = `${filterYear}년 기준으로 표시됩니다`;
    } else {
        filterText.textContent = '현재 기준으로 표시됩니다';
    }
    
    renderDashboardResidents();
    updateStatistics();
}

// 필터 초기화
function resetFilter() {
    filterYear = null;
    filterMonth = null;
    document.getElementById('filterYear').value = '';
    document.getElementById('filterMonth').value = '';
    document.getElementById('currentFilterText').textContent = '현재 기준으로 표시됩니다';
    renderDashboardResidents();
    updateStatistics();
}

// 대시보드 거주자 현황 렌더링 (기간 필터 적용, 현재 사용자만 표시, 빈슬롯 제외)
function renderDashboardResidents() {
    const tbody = document.getElementById('dashboardResidentsTableBody');
    if (!tbody) return;
    
    if (dormitories.length === 0) {
        tbody.innerHTML = '<tr><td colspan="12" class="empty-state">등록된 시설이 없습니다.</td></tr>';
        return;
    }
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // 필터 기간 설정
    let filterStartDate = null;
    let filterEndDate = null;
    
    if (filterYear && filterMonth) {
        filterStartDate = new Date(filterYear, filterMonth - 1, 1);
        filterEndDate = new Date(filterYear, filterMonth, 0); // 해당 월의 마지막 날
    } else if (filterYear) {
        filterStartDate = new Date(filterYear, 0, 1);
        filterEndDate = new Date(filterYear, 11, 31);
    }
    
    let html = '';
    const activeDormitories = dormitories.filter(dorm => dorm.status === 'active');
    
    activeDormitories.forEach(dorm => {
        let dormResidents = residents.filter(r => r.dormitory_id === dorm.id);
        
        // 기간 필터 적용
        if (filterStartDate && filterEndDate) {
            dormResidents = dormResidents.filter(r => {
                const checkIn = new Date(r.check_in_date);
                const checkOut = new Date(r.check_out_date);
                // 해당 기간에 입주했거나, 해당 기간 동안 거주했던 사람
                return (checkIn <= filterEndDate && checkOut >= filterStartDate);
            });
        } else {
            // 필터 없으면 현재 거주자만
            dormResidents = dormResidents.filter(r => {
                if (r.status !== 'active') return false;
                const checkOutDate = new Date(r.check_out_date);
                return checkOutDate >= today;
            });
        }
        
        // 현재 사용자가 있는 경우만 표시
        if (dormResidents.length === 0) return;
        
        dormResidents.forEach((resident, index) => {
            const isFirstRow = index === 0;
            
            // 현재 상태 확인 (오늘 기준으로 계속 사용중인지)
            const checkOutDate = new Date(resident.check_out_date);
            const isCurrentlyActive = checkOutDate >= today && resident.status === 'active';
            const statusBadge = isCurrentlyActive ? 
                '<span class="badge badge-active">진행중</span>' : 
                '<span class="badge badge-expired">완료</span>';
            
            html += '<tr>';
            
            if (isFirstRow) {
                html += `
                    <td rowspan="${dormResidents.length}" class="bg-light">${dorm.region}</td>
                    <td rowspan="${dormResidents.length}" class="bg-light">${dorm.name}</td>
                    <td rowspan="${dormResidents.length}" class="bg-light">${dorm.room_type}</td>
                    <td rowspan="${dormResidents.length}" class="bg-light">${dorm.capacity || 0}</td>
                    <td rowspan="${dormResidents.length}" class="bg-light">${dorm.room_number}</td>
                    <td rowspan="${dormResidents.length}" class="bg-light">${dorm.contract_company}</td>
                    <td rowspan="${dormResidents.length}" class="bg-light">
                        ${statusBadge}
                    </td>
                `;
            }
            
            html += `
                <td>${resident.department || '-'}</td>
                <td>${resident.name}</td>
                <td>${formatDate(resident.check_in_date)}</td>
                <td>${formatDate(resident.check_out_date)}</td>
                <td class="text-right">${resident.salary_deduction ? formatNumber(resident.salary_deduction) : '-'}</td>
            `;
            
            html += '</tr>';
        });
    });
    
    tbody.innerHTML = html || '<tr><td colspan="12" class="empty-state">등록된 거주자가 없습니다.</td></tr>';
}

// 시설 테이블 렌더링 (진행중인 것만)
function renderDormitoriesTable() {
    const tbody = document.getElementById('dormitoriesTableBody');
    if (!tbody) return;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // 진행중인 시설만 필터링
    const activeDormitories = dormitories.filter(d => {
        const expiryDate = new Date(d.contract_expiry);
        return expiryDate >= today && d.status === 'active';
    });
    
    if (activeDormitories.length === 0) {
        tbody.innerHTML = '<tr><td colspan="12" class="empty-state">진행중인 시설이 없습니다.</td></tr>';
        return;
    }
    
    tbody.innerHTML = activeDormitories.map(d => {
        return `
            <tr>
                <td>${d.region}</td>
                <td>${d.name}</td>
                <td>${d.room_type}</td>
                <td>${d.capacity || 0}</td>
                <td>${d.room_number}</td>
                <td>${d.contract_company}</td>
                <td>${d.contract_type}</td>
                <td class="text-right">${formatNumber(d.deposit)}</td>
                <td class="text-right">${formatNumber(d.monthly_rent)}</td>
                <td>${formatDate(d.contract_expiry)}</td>
                <td>
                    <span class="badge badge-active">진행중</span>
                </td>
                <td>
                    <button class="btn btn-edit" onclick="openDormitoryModal(${JSON.stringify(d).replace(/"/g, '&quot;')})">수정</button>
                    <button class="btn btn-danger" onclick="deleteDormitory(${d.id})">삭제</button>
                </td>
            </tr>
        `;
    }).join('');
}

// 거주자 테이블 렌더링 (현재 거주자만)
function renderResidentsTable() {
    const tbody = document.getElementById('residentsTableBody');
    if (!tbody) return;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let html = '';
    const activeDormitories = dormitories.filter(dorm => dorm.status === 'active');
    
    activeDormitories.forEach(dorm => {
        // 현재 거주자만 필터링 (퇴실일이 미래인 경우)
        const activeResidents = residents.filter(r => {
            if (r.dormitory_id !== dorm.id || r.status !== 'active') return false;
            const checkOutDate = new Date(r.check_out_date);
            return checkOutDate >= today;
        });
        
        const capacity = dorm.capacity || 0;
        
        for (let i = 0; i < capacity; i++) {
            const resident = activeResidents[i];
            const isFirstRow = i === 0;
            
            html += '<tr>';
            
            if (isFirstRow) {
                html += `
                    <td rowspan="${capacity}" class="bg-light">${dorm.region}</td>
                    <td rowspan="${capacity}" class="bg-light">${dorm.name}</td>
                    <td rowspan="${capacity}" class="bg-light">${dorm.room_type}</td>
                    <td rowspan="${capacity}" class="bg-light">${capacity}</td>
                    <td rowspan="${capacity}" class="bg-light">${dorm.room_number}</td>
                    <td rowspan="${capacity}" class="bg-light">${dorm.contract_company}</td>
                    <td rowspan="${capacity}" class="bg-light">
                        <span class="badge badge-active">진행중</span>
                    </td>
                `;
            }
            
            if (resident) {
                html += `
                    <td>${resident.department || '-'}</td>
                    <td>${resident.name}</td>
                    <td>${formatDate(resident.check_in_date)}</td>
                    <td>${formatDate(resident.check_out_date)}</td>
                    <td class="text-right">${resident.salary_deduction ? formatNumber(resident.salary_deduction) : '-'}</td>
                    <td>
                        <button class="btn btn-edit" onclick="openResidentModal(${JSON.stringify(resident).replace(/"/g, '&quot;')})">수정</button>
                        <button class="btn btn-danger" onclick="deleteResident(${resident.id})">삭제</button>
                    </td>
                `;
            } else {
                html += `
                    <td colspan="6" style="color: #9ca3af; text-align: center;">(빈 슬롯)</td>
                `;
            }
            
            html += '</tr>';
        }
    });
    
    tbody.innerHTML = html || '<tr><td colspan="13" class="empty-state">등록된 거주자가 없습니다.</td></tr>';
}

// 사용자 테이블 렌더링
function renderUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    if (!tbody) return;
    
    if (sampleUsers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="empty-state">등록된 사용자가 없습니다.</td></tr>';
        return;
    }
    
    let users = sampleUsers;
    
    tbody.innerHTML = users.map(u => {
        const roleBadge = u.role === 'admin' ? 
            '<span class="badge badge-admin">관리자</span>' : 
            '<span class="badge badge-user">일반사용자</span>';
        
        return `
            <tr>
                <td><strong>${u.username}</strong></td>
                <td>${u.name}</td>
                <td>${roleBadge}</td>
                <td>${formatDate(u.created_at)}</td>
                <td>${u.last_login === '-' ? '-' : formatDate(u.last_login)}</td>
                <td>
                    <button class="btn btn-edit" onclick="openUserModal(${JSON.stringify(u).replace(/"/g, '&quot;')})">수정</button>
                    <button class="btn btn-danger" onclick="deleteUser(${u.id})">삭제</button>
                </td>
            </tr>
        `;
    }).join('');
}

// 이력 관리 테이블 렌더링 (시설)
function renderHistoryTable() {
    const tbody = document.getElementById('historyTableBody');
    if (!tbody) return;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // 계약 만료된 시설만 필터링
    const expiredDormitories = dormitories.filter(d => {
        const expiryDate = new Date(d.contract_expiry);
        return expiryDate < today || d.status === 'expired';
    });
    
    if (expiredDormitories.length === 0) {
        tbody.innerHTML = '<tr><td colspan="11" class="empty-state">만료된 시설이 없습니다.</td></tr>';
        return;
    }
    
    tbody.innerHTML = expiredDormitories.map(d => {
        return `
            <tr class="expired-row">
                <td>${d.region}</td>
                <td>${d.name}</td>
                <td>${d.room_type}</td>
                <td>${d.capacity || 0}</td>
                <td>${d.room_number}</td>
                <td>${d.contract_company}</td>
                <td>${d.contract_type}</td>
                <td class="text-right">${formatNumber(d.deposit)}</td>
                <td class="text-right">${formatNumber(d.monthly_rent)}</td>
                <td>${formatDate(d.contract_expiry)}</td>
                <td>
                    <span class="badge badge-expired">만료</span>
                </td>
            </tr>
        `;
    }).join('');
}

// 이력 관리 테이블 렌더링 (거주자)
function renderResidentsHistoryTable() {
    const tbody = document.getElementById('residentsHistoryTableBody');
    if (!tbody) return;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // 퇴실 완료된 거주자만 필터링
    const expiredResidents = residents.filter(r => {
        const checkOutDate = new Date(r.check_out_date);
        return checkOutDate < today || r.status === 'expired';
    });
    
    if (expiredResidents.length === 0) {
        tbody.innerHTML = '<tr><td colspan="12" class="empty-state">퇴실 완료된 거주자가 없습니다.</td></tr>';
        return;
    }
    
    let html = '';
    expiredResidents.forEach(resident => {
        const dorm = dormitories.find(d => d.id === resident.dormitory_id);
        if (!dorm) return;
        
        html += `
            <tr class="expired-row">
                <td>${dorm.region}</td>
                <td>${dorm.name}</td>
                <td>${dorm.room_type}</td>
                <td>${dorm.capacity || 0}</td>
                <td>${dorm.room_number}</td>
                <td>${dorm.contract_company}</td>
                <td>
                    <span class="badge badge-expired">퇴실완료</span>
                </td>
                <td>${resident.department || '-'}</td>
                <td>${resident.name}</td>
                <td>${formatDate(resident.check_in_date)}</td>
                <td>${formatDate(resident.check_out_date)}</td>
                <td class="text-right">${resident.salary_deduction ? formatNumber(resident.salary_deduction) : '-'}</td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html || '<tr><td colspan="12" class="empty-state">퇴실 완료된 거주자가 없습니다.</td></tr>';
}

// 저장 기능 (최근 10개 자동 저장)
function handleSave() {
    const data = {
        dormitories: dormitories,
        residents: residents,
        users: sampleUsers,
        saved_at: new Date().toISOString()
    };
    
    // localStorage에 백업 저장 (최근 10개만)
    const backups = JSON.parse(localStorage.getItem('backups') || '[]');
    backups.unshift({
        ...data,
        timestamp: new Date().toISOString()
    });
    
    // 최근 10개만 유지
    if (backups.length > 10) {
        backups.splice(10);
    }
    
    localStorage.setItem('backups', JSON.stringify(backups));
    localStorage.setItem('currentData', JSON.stringify({
        dormitories: dormitories,
        residents: residents,
        users: sampleUsers
    }));
    
    // 파일 다운로드
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `기숙사관리_백업_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('데이터가 저장되었습니다! (최근 10개 백업 보관)');
}

// 백업 기능
function handleBackup() {
    handleSave();
}

// localStorage에서 데이터 불러오기
function loadDataFromStorage() {
    const savedData = localStorage.getItem('currentData');
    if (savedData) {
        const data = JSON.parse(savedData);
        dormitories = data.dormitories || dormitories;
        residents = data.residents || residents;
        if (data.users) {
            sampleUsers.length = 0;
            sampleUsers.push(...data.users);
        }
    }
}

// 시설 추가/수정 모달
let currentDormitoryId = null;

function openDormitoryModal(dormitory = null) {
    currentDormitoryId = dormitory ? dormitory.id : null;
    
    if (dormitory) {
        document.getElementById('dormitoryModalTitle').textContent = '기숙사 수정';
        document.getElementById('dormitoryId').value = dormitory.id;
        document.getElementById('region').value = dormitory.region;
        document.getElementById('name').value = dormitory.name;
        document.getElementById('roomType').value = dormitory.room_type;
        document.getElementById('capacity').value = dormitory.capacity;
        document.getElementById('roomNumber').value = dormitory.room_number;
        document.getElementById('contractCompany').value = dormitory.contract_company;
        document.getElementById('contractType').value = dormitory.contract_type;
        document.getElementById('deposit').value = dormitory.deposit;
        document.getElementById('monthlyRent').value = dormitory.monthly_rent || '';
        document.getElementById('contractExpiry').value = dormitory.contract_expiry;
        document.getElementById('category').value = dormitory.category;
    } else {
        document.getElementById('dormitoryModalTitle').textContent = '기숙사 추가';
        document.getElementById('dormitoryForm').reset();
        document.getElementById('dormitoryId').value = '';
    }
    
    document.getElementById('dormitoryModal').classList.add('active');
}

function closeDormitoryModal() {
    document.getElementById('dormitoryModal').classList.remove('active');
}

function handleDormitorySubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('dormitoryId').value;
    const dormitory = {
        region: document.getElementById('region').value,
        name: document.getElementById('name').value,
        room_type: document.getElementById('roomType').value,
        capacity: parseInt(document.getElementById('capacity').value),
        room_number: document.getElementById('roomNumber').value,
        contract_company: document.getElementById('contractCompany').value,
        contract_type: document.getElementById('contractType').value,
        deposit: parseInt(document.getElementById('deposit').value),
        monthly_rent: parseInt(document.getElementById('monthlyRent').value) || 0,
        contract_expiry: document.getElementById('contractExpiry').value,
        category: document.getElementById('category').value,
        status: 'active'
    };
    
    if (id) {
        // 수정
        const index = dormitories.findIndex(d => d.id == id);
        if (index !== -1) {
            dormitories[index] = { ...dormitories[index], ...dormitory };
        }
    } else {
        // 추가
        const newId = Math.max(...dormitories.map(d => d.id), 0) + 1;
        dormitories.push({ id: newId, ...dormitory });
    }
    
    closeDormitoryModal();
    renderDormitoriesTable();
    updateStatistics();
}

// 거주자 추가/수정 모달
let currentResidentId = null;

function openResidentModal(resident = null) {
    currentResidentId = resident ? resident.id : null;
    
    // 기숙사 선택 옵션 채우기
    const select = document.getElementById('residentDormitory');
    select.innerHTML = '<option value="">선택하세요</option>';
    dormitories.forEach(d => {
        const option = document.createElement('option');
        option.value = d.id;
        option.textContent = `${d.region} - ${d.name} - ${d.room_number}`;
        select.appendChild(option);
    });
    
    if (resident) {
        document.getElementById('residentModalTitle').textContent = '거주자 수정';
        document.getElementById('residentId').value = resident.id;
        document.getElementById('residentDormitory').value = resident.dormitory_id;
        document.getElementById('residentName').value = resident.name;
        document.getElementById('residentDepartment').value = resident.department || '';
        document.getElementById('checkInDate').value = resident.check_in_date;
        document.getElementById('checkOutDate').value = resident.check_out_date;
        document.getElementById('residentSalaryDeduction').value = resident.salary_deduction || '';
    } else {
        document.getElementById('residentModalTitle').textContent = '거주자 추가';
        document.getElementById('residentForm').reset();
        document.getElementById('residentId').value = '';
    }
    
    document.getElementById('residentModal').classList.add('active');
}

function closeResidentModal() {
    document.getElementById('residentModal').classList.remove('active');
}

function handleResidentSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('residentId').value;
    const resident = {
        dormitory_id: parseInt(document.getElementById('residentDormitory').value),
        name: document.getElementById('residentName').value,
        department: document.getElementById('residentDepartment').value,
        check_in_date: document.getElementById('checkInDate').value,
        check_out_date: document.getElementById('checkOutDate').value,
        salary_deduction: parseInt(document.getElementById('residentSalaryDeduction').value) || 0,
        status: 'active'
    };
    
    if (id) {
        // 수정
        const index = residents.findIndex(r => r.id == id);
        if (index !== -1) {
            residents[index] = { ...residents[index], ...resident };
        }
    } else {
        // 추가
        const newId = Math.max(...residents.map(r => r.id), 0) + 1;
        residents.push({ id: newId, ...resident });
    }
    
    closeResidentModal();
    
    // 이력 데이터 저장 (localStorage)
    const residentId = id ? parseInt(id) : Math.max(...residents.map(r => r.id), 0) + 1;
    saveResidentHistory({ id: residentId, ...resident }, id ? 'update' : 'create');
    
    renderResidentsTable();
    renderDashboardResidents();
    updateStatistics();
}

// 거주자 이력 저장 (과거 데이터 추적)
function saveResidentHistory(resident, action) {
    const historyKey = 'residentHistory';
    let history = JSON.parse(localStorage.getItem(historyKey) || '[]');
    
    const historyEntry = {
        resident_id: resident.id,
        action: action, // 'create', 'update', 'delete'
        data: { ...resident },
        timestamp: new Date().toISOString(),
        year: new Date().getFullYear(),
        month: new Date().getMonth() + 1
    };
    
    history.push(historyEntry);
    
    // 최근 1000개만 유지
    if (history.length > 1000) {
        history = history.slice(-1000);
    }
    
    localStorage.setItem(historyKey, JSON.stringify(history));
}

// 사용자 추가/수정 모달
let currentUserId = null;

function openUserModal(user = null) {
    currentUserId = user ? user.id : null;
    
    if (user) {
        document.getElementById('userModalTitle').textContent = '사용자 수정';
        document.getElementById('userId').value = user.id;
        document.getElementById('userUsername').value = user.username;
        document.getElementById('userPassword').value = '';
        document.getElementById('userPassword').placeholder = '변경 시에만 입력';
        document.getElementById('userName').value = user.name;
        document.getElementById('userRole').value = user.role;
    } else {
        document.getElementById('userModalTitle').textContent = '사용자 추가';
        document.getElementById('userForm').reset();
        document.getElementById('userId').value = '';
        document.getElementById('userPassword').placeholder = '비밀번호 입력';
        document.getElementById('userPassword').required = true;
    }
    
    document.getElementById('userModal').classList.add('active');
}

function closeUserModal() {
    document.getElementById('userModal').classList.remove('active');
}

function handleUserSubmit(e) {
    e.preventDefault();
    
    const id = document.getElementById('userId').value;
    const password = document.getElementById('userPassword').value;
    
    if (!id && !password) {
        alert('신규 사용자는 비밀번호가 필요합니다.');
        return;
    }
    
    const user = {
        username: document.getElementById('userUsername').value,
        name: document.getElementById('userName').value,
        role: document.getElementById('userRole').value,
        created_at: id ? sampleUsers.find(u => u.id == id).created_at : new Date().toISOString().split('T')[0],
        last_login: id ? sampleUsers.find(u => u.id == id).last_login : '-'
    };
    
    if (id) {
        // 수정
        const index = sampleUsers.findIndex(u => u.id == id);
        if (index !== -1) {
            sampleUsers[index] = { ...sampleUsers[index], ...user };
        }
    } else {
        // 추가
        const newId = Math.max(...sampleUsers.map(u => u.id), 0) + 1;
        sampleUsers.push({ id: newId, ...user, password: password });
    }
    
    closeUserModal();
    renderUsersTable();
}

// 삭제 기능
function deleteDormitory(id) {
    if (!confirm('정말 삭제하시겠습니까?')) return;
    dormitories = dormitories.filter(d => d.id !== id);
    residents = residents.filter(r => r.dormitory_id !== id);
    renderDormitoriesTable();
    renderResidentsTable();
    renderDashboardResidents();
    updateStatistics();
}

function deleteResident(id) {
    if (!confirm('정말 삭제하시겠습니까?')) return;
    
    const resident = residents.find(r => r.id === id);
    if (resident) {
        saveResidentHistory(resident, 'delete');
    }
    
    residents = residents.filter(r => r.id !== id);
    renderResidentsTable();
    renderDashboardResidents();
    updateStatistics();
}

function deleteUser(id) {
    if (!confirm('정말 삭제하시겠습니까?')) return;
    const index = sampleUsers.findIndex(u => u.id === id);
    if (index !== -1) {
        sampleUsers.splice(index, 1);
    }
    renderUsersTable();
}

// 유틸리티 함수
function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR');
}

function formatNumber(num) {
    if (!num) return '-';
    return new Intl.NumberFormat('ko-KR').format(num) + '원';
}

// 엑셀 다운로드 기능
function handleExcelDownload() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // 필터 기간 설정
    let filterStartDate = null;
    let filterEndDate = null;
    let filterText = '현재';
    
    if (filterYear && filterMonth) {
        filterStartDate = new Date(filterYear, filterMonth - 1, 1);
        filterEndDate = new Date(filterYear, filterMonth, 0);
        filterText = `${filterYear}년 ${filterMonth}월`;
    } else if (filterYear) {
        filterStartDate = new Date(filterYear, 0, 1);
        filterEndDate = new Date(filterYear, 11, 31);
        filterText = `${filterYear}년`;
    }
    
    // 현재 이용현황 데이터 수집
    let excelData = [];
    const activeDormitories = dormitories.filter(dorm => dorm.status === 'active');
    
    activeDormitories.forEach(dorm => {
        let dormResidents = residents.filter(r => r.dormitory_id === dorm.id);
        
        // 기간 필터 적용
        if (filterStartDate && filterEndDate) {
            dormResidents = dormResidents.filter(r => {
                const checkIn = new Date(r.check_in_date);
                const checkOut = new Date(r.check_out_date);
                return (checkIn <= filterEndDate && checkOut >= filterStartDate);
            });
        } else {
            dormResidents = dormResidents.filter(r => {
                if (r.status !== 'active') return false;
                const checkOutDate = new Date(r.check_out_date);
                return checkOutDate >= today;
            });
        }
        
        if (dormResidents.length === 0) return;
        
        dormResidents.forEach((resident) => {
            const checkOutDate = new Date(resident.check_out_date);
            const isCurrentlyActive = checkOutDate >= today && resident.status === 'active';
            const status = isCurrentlyActive ? '진행중' : '완료';
            
            excelData.push({
                '지역': dorm.region,
                '기숙사명': dorm.name,
                '룸유형': dorm.room_type,
                'TO': dorm.capacity || 0,
                '호 수': dorm.room_number,
                '계약회사': dorm.contract_company,
                '구분': status,
                '회사명': resident.department || '-',
                '사용자': resident.name,
                '입주일': formatDate(resident.check_in_date),
                '퇴실일': formatDate(resident.check_out_date),
                '급여공제': resident.salary_deduction || 0
            });
        });
    });
    
    // CSV 형식으로 변환
    if (excelData.length === 0) {
        alert('다운로드할 데이터가 없습니다.');
        return;
    }
    
    // 헤더
    const headers = ['지역', '기숙사명', '룸유형', 'TO', '호 수', '계약회사', '구분', '회사명', '사용자', '입주일', '퇴실일', '급여공제'];
    
    // CSV 데이터 생성
    let csvContent = '\uFEFF'; // UTF-8 BOM 추가 (한글 깨짐 방지)
    csvContent += headers.join(',') + '\n';
    
    excelData.forEach(row => {
        const values = headers.map(header => {
            const value = row[header];
            // 쉼표나 따옴표가 있으면 따옴표로 감싸기
            if (typeof value === 'string' && (value.includes(',') || value.includes('"'))) {
                return '"' + value.replace(/"/g, '""') + '"';
            }
            return value;
        });
        csvContent += values.join(',') + '\n';
    });
    
    // 파일 다운로드
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `기숙사_이용현황_${filterText}_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('엑셀 파일이 다운로드되었습니다!');
}
