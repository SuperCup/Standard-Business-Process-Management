// 全局变量
let currentUser = {
    id: 1,
    name: '张三',
    role: 'business_user', // business_user, admin, manager
    team: 'A组'
};

// 标准交付文件介绍说明
const fileDescriptions = {
    // 到店营销文件说明
    'POD项目启动会议纪要': '记录项目启动会议的关键决策、参与人员、时间安排和后续行动计划，确保项目团队对目标和职责有清晰认知。',
    '业务需求确认书': '详细描述客户的业务需求、期望目标、约束条件和成功标准，作为项目执行的重要依据。',
    '项目范围说明书': '明确项目的工作范围、交付物、时间节点和资源需求，避免项目范围蔓延。',
    'POD团队角色分工表': '清晰定义POD团队各成员的职责分工、汇报关系和协作方式，确保团队高效运作。',
    '第三方服务商对接清单': '列出需要对接的第三方服务商信息、对接内容、时间安排和责任人，确保外部协作顺畅。',
    'POD项目报价单': '详细的项目成本核算和报价明细，包括人力成本、技术成本、第三方费用等。',
    '成本核算分析表': '项目各阶段的成本分解和预算分析，为项目财务管理提供依据。',
    '业务合作合同': '与客户签署的正式合作协议，明确双方权利义务、付款条件和违约责任。',
    '优惠券发放方案书': '详细的优惠券策略设计，包括券种类型、面额设置、发放规则和使用限制。',
    '发券规则配置表': '系统配置所需的发券规则参数，包括触发条件、发放数量和有效期设置。',
    '风控策略文档': '针对优惠券发放的风险控制措施，防范刷券、套现等异常行为。',
    '营销活动提报单': '向平台提交的活动申请表，包含活动详情、预期效果和资源需求。',
    '系统配置清单': '活动上线所需的系统配置项目清单，确保技术实施的准确性。',
    '功能测试报告': '活动功能的测试结果报告，验证系统功能的正确性和稳定性。',
    '营销效果分析报告': '活动结束后的数据分析报告，评估活动效果并提出优化建议。',
    '数据监控看板': '实时监控活动数据的可视化看板，帮助及时发现和处理异常情况。',
    '业务优化方案': '基于数据分析结果提出的业务优化建议和改进措施。',
    '风险控制报告': '项目执行过程中的风险识别、评估和控制措施执行情况报告。',
    '异常预警记录': '系统监控发现的异常情况记录和处理过程文档。',
    '应急处理方案': '针对可能出现的紧急情况制定的应对预案和处理流程。',
    '项目费用结算单': '项目完成后的费用结算明细，包括实际成本和收益分析。',
    '项目总结报告': '项目执行过程的全面总结，包括成功经验、问题教训和改进建议。',
    '最佳实践案例文档': '项目中形成的可复制推广的最佳实践经验总结。',
    
    // 即时零售文件说明
    '客户需求调研报告': '通过深度访谈和问卷调研，全面了解客户的业务需求、痛点和期望，为项目设计提供基础。',
    '市场分析评估报告': '分析目标市场的竞争格局、用户特征、发展趋势，评估项目的市场机会和风险。',
    '项目可行性分析书': '从技术、商业、运营等维度评估项目的可行性，为决策提供科学依据。',
    '商品信息清单': '详细的商品基础信息表，包括商品编码、规格、属性、图片等标准化信息。',
    '价格策略方案': '基于市场分析制定的商品定价策略，包括定价模型、促销策略和价格调整机制。',
    '库存管理配置表': '商品库存管理的配置参数，包括安全库存、补货策略和库存预警设置。',
    '配送网络规划图': '配送服务覆盖范围的可视化地图，标注配送中心、服务半径和配送时效。',
    '运力配置分析表': '配送运力需求分析和配置方案，包括人员配置、车辆安排和运力调度策略。',
    '配送路径优化方案': '基于算法优化的配送路径规划方案，提高配送效率和降低成本。',
    '系统对接技术方案': '与客户系统对接的技术实施方案，包括接口设计、数据格式和对接流程。',
    '系统上线清单': '系统正式上线前的检查清单，确保所有功能和配置都已就绪。',
    '运营监控看板': '实时监控业务运营数据的可视化看板，包括订单量、配送时效、异常情况等。',
    '配送运营报告': '定期的配送业务运营分析报告，评估配送效率和服务质量。',
    '异常处理记录表': '配送过程中异常情况的记录和处理过程文档，用于持续改进。',
    '业务效果评估报告': '项目实施效果的综合评估报告，包括关键指标达成情况和ROI分析。',
    '用户满意度调研报告': '通过用户调研了解服务满意度，识别改进机会和优化方向。',
    '业务优化建议方案': '基于运营数据和用户反馈提出的业务优化建议和实施计划。',
    
    // 物码营销文件说明
    '物码营销策略方案': '全面的物码营销策略设计，包括目标定位、应用场景、技术选型和实施路径。',
    '编码规则设计文档': '物码编码的标准规则和格式定义，确保编码的唯一性、可读性和扩展性。',
    '应用场景设计书': '详细的物码应用场景设计，包括用户交互流程、功能需求和体验设计。',
    '物码批量生成文件': '批量生成的物码数据文件，包含编码信息、关联数据和使用说明。',
    '质量检测报告': '物码生成质量的检测报告，验证编码的正确性、唯一性和可扫描性。',
    '数据录入操作清单': '物码数据录入系统的操作指南和检查清单，确保数据准确性。',
    '扫码营销活动方案': '基于物码的营销活动设计方案，包括活动规则、奖励机制和用户体验流程。',
    '奖品配置清单': '营销活动中的奖品设置清单，包括奖品类型、数量、价值和发放规则。',
    '活动规则制定书': '营销活动的详细规则说明，包括参与条件、中奖规则和兑奖流程。',
    '扫码数据分析报告': '扫码行为的数据统计和分析报告，了解用户参与度和活动效果。',
    '用户行为画像分析': '基于扫码数据构建的用户行为画像，为精准营销提供数据支持。',
    '营销效果评估报告': '营销活动的效果评估报告，包括参与率、转化率和ROI分析。',
    '防伪验证技术方案': '产品防伪验证的技术实现方案，包括验证算法、安全机制和用户界面。',
    '产品溯源查询系统': '产品溯源信息查询系统的设计和实现方案，提供完整的产品追溯链条。',
    '异常监控预警报告': '防伪和溯源过程中的异常监控机制和预警处理报告。'
};

// 模拟数据
const businessData = {
    daodian: {
        name: '到店营销',
        stages: [
            {
                id: 1,
                name: '项目启动',
                description: 'POD团队组建、需求确认、第三方签约流程',
                steps: [
                    {
                        step: 1,
                        name: '业务团队发起会议',
                        description: '业务团队发起项目启动会议，邀请POD团队成员参与',
                        participants: ['业务团队'],
                        duration: '0.5天'
                    },
                    {
                        step: 2,
                        name: 'POD团队参会确认',
                        description: 'POD运营、产品、设计三个角色分别参会，确认项目需求和可行性',
                        participants: ['POD运营', 'POD产品', 'POD设计'],
                        duration: '0.5天'
                    },
                    {
                        step: 3,
                        name: '投放服务商确认',
                        description: '确认第三方签约需求，联系投放服务商进行能力确认',
                        participants: ['POD运营', '投放服务商'],
                        duration: '0.5天'
                    },
                    {
                        step: 4,
                        name: '文档交付与归档',
                        description: '整理会议纪要，确认项目范围，完成标准文档交付',
                        participants: ['POD团队'],
                        duration: '0.5天'
                    }
                ],
                deliverables: [
                    'POD项目启动会议纪要',
                    '业务需求确认书',
                    '项目范围说明书',
                    'POD团队角色分工表',
                    '第三方服务商对接清单'
                ],
                duration: '1-2天'
            },
            {
                id: 2,
                name: '项目报价及请款',
                description: '成本核算、报价制定、合同签署',
                steps: [
                    {
                        step: 1,
                        name: '成本核算分析',
                        description: '分析项目各阶段成本，包括人力、技术、第三方费用',
                        participants: ['POD运营', '财务团队'],
                        duration: '1天'
                    },
                    {
                        step: 2,
                        name: '报价方案制定',
                        description: '基于成本分析制定详细报价方案',
                        participants: ['POD运营', '商务团队'],
                        duration: '0.5天'
                    },
                    {
                        step: 3,
                        name: '合同签署流程',
                        description: '与客户协商并签署正式合作协议',
                        participants: ['商务团队', '法务团队'],
                        duration: '1-2天'
                    }
                ],
                deliverables: ['POD项目报价单', '成本核算分析表', '业务合作合同'],
                duration: '2-3天'
            },
            {
                id: 3,
                name: '发券方案',
                description: '优惠券策略设计、发放规则制定、风控策略',
                steps: [
                    {
                        step: 1,
                        name: '券种策略设计',
                        description: '根据业务目标设计优惠券类型、面额、使用规则',
                        participants: ['POD产品', '业务团队'],
                        duration: '1-2天'
                    },
                    {
                        step: 2,
                        name: '发放规则配置',
                        description: '制定发券触发条件、数量限制、有效期等规则',
                        participants: ['POD产品', 'POD运营'],
                        duration: '1天'
                    },
                    {
                        step: 3,
                        name: '风控策略制定',
                        description: '设计防刷券、防套现等风险控制措施',
                        participants: ['风控团队', 'POD产品'],
                        duration: '1-2天'
                    }
                ],
                deliverables: ['优惠券发放方案书', '发券规则配置表', '风控策略文档'],
                duration: '3-5天'
            },
            {
                id: 4,
                name: '活动提报与配置',
                description: '活动方案提报、系统配置、测试验证',
                steps: [
                    {
                        step: 1,
                        name: '活动方案提报',
                        description: '向平台提交完整的营销活动申请',
                        participants: ['POD运营', '平台对接人'],
                        duration: '0.5天'
                    },
                    {
                        step: 2,
                        name: '系统配置实施',
                        description: '根据方案进行系统参数配置和功能设置',
                        participants: ['技术团队', 'POD产品'],
                        duration: '1天'
                    },
                    {
                        step: 3,
                        name: '功能测试验证',
                        description: '全面测试活动功能，确保系统稳定性',
                        participants: ['测试团队', 'POD产品'],
                        duration: '1-2天'
                    }
                ],
                deliverables: ['营销活动提报单', '系统配置清单', '功能测试报告'],
                duration: '2-3天'
            },
            {
                id: 5,
                name: '活动效果分析',
                description: '数据监控、效果评估、优化建议',
                steps: [
                    {
                        step: 1,
                        name: '实时数据监控',
                        description: '监控活动关键指标，及时发现异常情况',
                        participants: ['数据分析师', 'POD运营'],
                        duration: '持续进行'
                    },
                    {
                        step: 2,
                        name: '效果评估分析',
                        description: '分析活动效果，评估ROI和业务目标达成情况',
                        participants: ['数据分析师', '业务团队'],
                        duration: '定期进行'
                    },
                    {
                        step: 3,
                        name: '优化建议制定',
                        description: '基于数据分析提出业务优化建议',
                        participants: ['POD团队', '业务团队'],
                        duration: '定期进行'
                    }
                ],
                deliverables: ['营销效果分析报告', '数据监控看板', '业务优化方案'],
                duration: '持续进行'
            },
            {
                id: 6,
                name: '风控与预警',
                description: '风险监控、异常预警、应急处理',
                steps: [
                    {
                        step: 1,
                        name: '风险实时监控',
                        description: '监控异常行为，识别潜在风险',
                        participants: ['风控团队', '技术团队'],
                        duration: '持续进行'
                    },
                    {
                        step: 2,
                        name: '异常预警处理',
                        description: '及时响应预警信息，采取应对措施',
                        participants: ['风控团队', 'POD运营'],
                        duration: '实时响应'
                    },
                    {
                        step: 3,
                        name: '应急方案执行',
                        description: '执行应急处理方案，最小化风险影响',
                        participants: ['应急响应团队'],
                        duration: '紧急情况'
                    }
                ],
                deliverables: ['风险控制报告', '异常预警记录', '应急处理方案'],
                duration: '持续进行'
            },
            {
                id: 7,
                name: '项目结算',
                description: '费用结算、项目总结、经验沉淀',
                steps: [
                    {
                        step: 1,
                        name: '费用核算结算',
                        description: '核算项目实际成本，进行费用结算',
                        participants: ['财务团队', 'POD运营'],
                        duration: '0.5天'
                    },
                    {
                        step: 2,
                        name: '项目总结分析',
                        description: '总结项目执行过程，分析成功经验和问题',
                        participants: ['POD团队', '业务团队'],
                        duration: '0.5天'
                    },
                    {
                        step: 3,
                        name: '最佳实践沉淀',
                        description: '整理项目最佳实践，形成可复制的经验',
                        participants: ['POD团队', '知识管理团队'],
                        duration: '1天'
                    }
                ],
                deliverables: ['项目费用结算单', '项目总结报告', '最佳实践案例文档'],
                duration: '1-2天'
            },
            {
                id: 8,
                name: '经验沉淀与知识管理',
                description: '最佳实践整理、知识库更新、团队培训',
                steps: [
                    {
                        step: 1,
                        name: '经验案例整理',
                        description: '整理项目中的成功案例和失败教训',
                        participants: ['知识管理团队', 'POD团队'],
                        duration: '0.5天'
                    },
                    {
                        step: 2,
                        name: '知识库更新',
                        description: '更新内部知识库，完善流程文档',
                        participants: ['知识管理团队'],
                        duration: '0.5天'
                    }
                ],
                deliverables: ['最佳实践案例库', '流程优化建议书'],
                duration: '1天'
            }
        ],
        cases: [
            { name: '某连锁餐饮到店营销案例', file: 'daodian_case_1.pdf' },
            { name: '零售门店引流活动案例', file: 'daodian_case_2.pdf' },
            { name: '美妆品牌到店体验案例', file: 'daodian_case_3.pdf' }
        ]
    },
    jishi: {
        name: '即时零售',
        description: '基于地理位置的即时配送零售服务，为消费者提供快速便捷的购物体验',
        capabilities: [
            '商品库存管理',
            '订单处理系统',
            '配送路径优化',
            '用户体验提升'
        ],
        effects: [
            '配送时效提升60%',
            '用户满意度达95%',
            '订单处理效率提升40%',
            '库存周转率提升35%'
        ],
        stages: [
            {
                id: 1,
                name: '需求分析',
                description: '客户需求调研、市场分析、可行性评估',
                deliverables: ['客户需求调研报告', '市场分析评估报告', '项目可行性分析书'],
                duration: '2-3天'
            },
            {
                id: 2,
                name: '商品上架',
                description: '商品信息录入、价格策略、库存管理',
                deliverables: ['商品信息清单', '价格策略方案', '库存管理配置表'],
                duration: '1-2天'
            },
            {
                id: 3,
                name: '配送网络',
                description: '配送范围规划、运力配置、路径优化',
                deliverables: ['配送网络规划图', '运力配置分析表', '配送路径优化方案'],
                duration: '3-5天'
            },
            {
                id: 4,
                name: '系统对接',
                description: '技术对接、数据同步、功能测试',
                deliverables: ['系统对接技术方案', '功能测试报告', '系统上线清单'],
                duration: '5-7天'
            },
            {
                id: 5,
                name: '运营监控',
                description: '订单监控、配送跟踪、异常处理',
                deliverables: ['运营监控看板', '配送运营报告', '异常处理记录表'],
                duration: '持续进行'
            },
            {
                id: 6,
                name: '效果评估',
                description: '业务数据分析、用户反馈、优化建议',
                deliverables: ['业务效果评估报告', '用户满意度调研报告', '业务优化建议方案'],
                duration: '定期进行'
            }
        ],
        cases: [
            { name: '生鲜电商即时配送案例', file: 'jishi_case_1.pdf' },
            { name: '药品即时零售解决方案', file: 'jishi_case_2.pdf' }
        ]
    },
    wuma: {
        name: '物码营销',
        description: 'xxx',
        capabilities: [
            'xxx',
            'xxx',
            'xxx',
            'xxx'
        ],
        effects: [
            'xxx',
            'xxx',
            'xxx',
            'xxx'
        ],
        stages: [
            {
                id: 1,
                name: '物码策略',
                description: '物码类型选择、编码规则、应用场景设计',
                deliverables: ['物码营销策略方案', '编码规则设计文档', '应用场景设计书'],
                duration: '2-3天'
            },
            {
                id: 2,
                name: '码生成配置',
                description: '批量生成物码、质量检测、数据库录入',
                deliverables: ['物码批量生成文件', '质量检测报告', '数据录入操作清单'],
                duration: '1-2天'
            },
            {
                id: 3,
                name: '营销活动',
                description: '扫码营销活动设计、奖品配置、规则制定',
                deliverables: ['扫码营销活动方案', '奖品配置清单', '活动规则制定书'],
                duration: '3-4天'
            },
            {
                id: 4,
                name: '数据分析',
                description: '扫码数据统计、用户行为分析、效果评估',
                deliverables: ['扫码数据分析报告', '用户行为画像分析', '营销效果评估报告'],
                duration: '持续进行'
            },
            {
                id: 5,
                name: '防伪溯源',
                description: '防伪验证、溯源查询、异常监控',
                deliverables: ['防伪验证技术方案', '产品溯源查询系统', '异常监控预警报告'],
                duration: '持续进行'
            }
        ],
        cases: [
            { name: '白酒防伪溯源物码案例', file: 'wuma_case_1.pdf' },
            { name: '化妆品扫码营销案例', file: 'wuma_case_2.pdf' }
        ]
    }
};

// 待办任务数据
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// 工具函数
function showAlert(message, type = 'info') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} fade-in`;
    alertDiv.innerHTML = `
        <div class="flex items-center justify-between">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" class="text-gray-500 hover:text-gray-700">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    document.body.insertBefore(alertDiv, document.body.firstChild);
    
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// 案例下载功能
function downloadCases(businessType) {
    const business = businessData[businessType];
    if (!business || !business.cases) {
        showAlert('暂无可下载的案例文件', 'warning');
        return;
    }
    
    // 创建下载模态框
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-semibold">${business.name} - 经典案例下载</h3>
                <button onclick="this.closest('.modal').remove()" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="space-y-3">
                ${business.cases.map(caseItem => `
                    <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div class="flex items-center">
                            <i class="fas fa-file-pdf text-red-500 mr-3"></i>
                            <span class="text-sm font-medium">${caseItem.name}</span>
                        </div>
                        <button onclick="downloadFile('${caseItem.file}')" class="btn btn-outline btn-sm">
                            <i class="fas fa-download mr-1"></i>下载
                        </button>
                    </div>
                `).join('')}
            </div>
            <div class="mt-6 text-center">
                <button onclick="this.closest('.modal').remove()" class="btn btn-secondary">
                    关闭
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// 下载标准交付文件
function downloadDeliverable(filename) {
    // 模拟文件下载
    const link = document.createElement('a');
    link.href = `#`; // 实际项目中应该是真实的文件URL
    link.download = filename;
    link.click();
    
    showAlert(`正在下载文件：${filename}`, 'info');
}

// 显示文件介绍提示
function showFileTooltip(event, filename) {
    const description = fileDescriptions[filename];
    if (!description) return;
    
    // 移除已存在的提示框
    const existingTooltip = document.querySelector('.file-tooltip');
    if (existingTooltip) {
        existingTooltip.remove();
    }
    
    // 创建提示框
    const tooltip = document.createElement('div');
    tooltip.className = 'file-tooltip';
    tooltip.innerHTML = `
        <div class="tooltip-title">${filename}</div>
        <div class="tooltip-content">${description}</div>
    `;
    
    document.body.appendChild(tooltip);
    
    // 定位提示框
    const rect = event.target.getBoundingClientRect();
    tooltip.style.left = rect.left + 'px';
    tooltip.style.top = (rect.bottom + 10) + 'px';
    
    // 确保提示框不超出屏幕
    const tooltipRect = tooltip.getBoundingClientRect();
    if (tooltipRect.right > window.innerWidth) {
        tooltip.style.left = (window.innerWidth - tooltipRect.width - 10) + 'px';
    }
    if (tooltipRect.bottom > window.innerHeight) {
        tooltip.style.top = (rect.top - tooltipRect.height - 10) + 'px';
    }
}

// 隐藏文件介绍提示
function hideFileTooltip() {
    const tooltip = document.querySelector('.file-tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// 渲染流程图形式的阶段展示
function renderProcessFlow(businessType) {
    const business = businessData[businessType];
    if (!business || !business.stages) return '';
    
    let flowHtml = '<div class="process-flow-container">';
    
    business.stages.forEach((stage, index) => {
        const isLast = index === business.stages.length - 1;
        
        flowHtml += `
            <div class="process-stage" data-stage-id="${stage.id}">
                <div class="stage-header">
                    <div class="stage-number">${stage.id}</div>
                    <div class="stage-title">${stage.name}</div>
                    <div class="stage-duration">${stage.duration}</div>
                </div>
                
                <div class="stage-content">
                    <div class="stage-description">${stage.description}</div>
                    
                    ${stage.steps ? `
                        <div class="stage-steps">
                            <h4>执行步骤：</h4>
                            ${stage.steps.map(step => `
                                <div class="step-item">
                                    <span class="step-number">${step.step}</span>
                                    <div class="step-content">
                                        <div class="step-name">${step.name}</div>
                                        <div class="step-description">${step.description}</div>
                                        <div class="step-meta">
                                            <span class="step-participants">参与角色：${step.participants.join('、')}</span>
                                            <span class="step-duration">执行时间：${step.duration}</span>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                    
                    <div class="stage-deliverables">
                        <h4>标准交付文件：</h4>
                        <div class="deliverables-list">
                            ${stage.deliverables.map(file => `
                                <div class="deliverable-item" 
                                     onmouseover="showFileTooltip(event, '${file}')"
                                     onmouseout="hideFileTooltip()">
                                    <span class="file-name">${file}</span>
                                    <button class="download-btn" onclick="downloadDeliverable('${file}')" title="下载文件">
                                        <i class="icon-download">⬇</i>
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
                
                ${!isLast ? '<div class="flow-connector"></div>' : ''}
            </div>
        `;
    });
    
    flowHtml += '</div>';
    return flowHtml;
}

function downloadFile(filename) {
    // 模拟文件下载
    showAlert(`正在下载 ${filename}...`, 'info');
    
    // 实际项目中这里应该是真实的文件下载逻辑
    setTimeout(() => {
        showAlert(`${filename} 下载完成`, 'success');
    }, 2000);
}

// 创建待办任务
function createTask(businessType, taskName, projectCode) {
    const business = businessData[businessType];
    if (!business) {
        showAlert('业务类型不存在', 'error');
        return false;
    }
    
    const task = {
        id: generateId(),
        name: taskName,
        projectCode: projectCode,
        businessType: businessType,
        businessName: business.name,
        stages: business.stages.map(stage => ({
            ...stage,
            status: 'pending', // pending, in-progress, completed
            startDate: null,
            endDate: null,
            notes: ''
        })),
        status: 'pending',
        createdBy: currentUser.id,
        createdByName: currentUser.name,
        team: currentUser.team,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
    
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
    showAlert('待办任务创建成功！', 'success');
    return true;
}

// 获取用户相关的任务
function getUserTasks() {
    return tasks.filter(task => 
        task.createdBy === currentUser.id || 
        task.team === currentUser.team
    );
}

// 更新任务状态
function updateTaskStage(taskId, stageId, status, notes = '') {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return false;
    
    const stage = task.stages.find(s => s.id === stageId);
    if (!stage) return false;
    
    const oldStatus = stage.status;
    stage.status = status;
    stage.notes = notes;
    
    if (status === 'in-progress' && oldStatus === 'pending') {
        stage.startDate = new Date().toISOString();
    }
    
    if (status === 'completed' && oldStatus !== 'completed') {
        stage.endDate = new Date().toISOString();
    }
    
    task.updatedAt = new Date().toISOString();
    
    // 检查是否所有阶段都完成
    const allCompleted = task.stages.every(s => s.status === 'completed');
    if (allCompleted) {
        task.status = 'completed';
    } else if (task.stages.some(s => s.status === 'in-progress')) {
        task.status = 'in-progress';
    }
    
    localStorage.setItem('tasks', JSON.stringify(tasks));
    return true;
}

// 格式化日期
function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN') + ' ' + date.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// 获取状态显示文本
function getStatusText(status) {
    const statusMap = {
        'pending': '待开始',
        'in-progress': '进行中',
        'completed': '已完成'
    };
    return statusMap[status] || status;
}

// 获取用户相关的任务
function getUserTasks() {
    return tasks.filter(task => 
        task.createdBy === currentUser.id || 
        task.team === currentUser.team
    );
}

// 更新任务状态
function updateTaskStage(taskId, stageId, status, notes = '') {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return false;
    
    const stage = task.stages.find(s => s.id === stageId);
    if (!stage) return false;
    
    stage.status = status;
    stage.notes = notes;
    
    if (status === 'in-progress' && !stage.startDate) {
        stage.startDate = new Date().toISOString();
    }
    
    if (status === 'completed' && !stage.endDate) {
        stage.endDate = new Date().toISOString();
    }
    
    task.updatedAt = new Date().toISOString();
    
    // 检查是否所有阶段都完成
    const allCompleted = task.stages.every(s => s.status === 'completed');
    if (allCompleted) {
        task.status = 'completed';
    } else if (task.stages.some(s => s.status === 'in-progress')) {
        task.status = 'in-progress';
    }
    
    localStorage.setItem('tasks', JSON.stringify(tasks));
    return true;
}

// 格式化日期
function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN') + ' ' + date.toLocaleTimeString('zh-CN', {
        hour: '2-digit',
        minute: '2-digit'
    });
}

// 获取状态显示文本
function getStatusText(status) {
    const statusMap = {
        'pending': '待开始',
        'in-progress': '进行中',
        'completed': '已完成'
    };
    return statusMap[status] || status;
}

// 创建业务流程
function createBusinessProcess(businessType) {
    // 显示创建流程的模态框或跳转到创建页面
    const processName = prompt(`请输入${businessType}流程名称：`);
    if (!processName) return;
    
    const projectCode = prompt('请输入项目编号：');
    if (!projectCode) return;
    
    // 创建新的业务流程任务
    const newTask = {
        id: generateId(),
        title: processName,
        business: businessType,
        projectCode: projectCode,
        status: 'pending',
        createdAt: new Date().toLocaleDateString('zh-CN'),
        createdBy: currentUser.name,
        stages: businessData[getBusinessKey(businessType)]?.stages || [],
        currentStage: 1,
        progress: 0
    };
    
    // 保存到localStorage
    let businessTasks = JSON.parse(localStorage.getItem('businessTasks') || '[]');
    businessTasks.push(newTask);
    localStorage.setItem('businessTasks', JSON.stringify(businessTasks));
    
    // 显示成功消息
    showAlert(`${businessType}流程"${processName}"创建成功！`, 'success');
    
    // 刷新最近任务显示
    if (typeof loadRecentTasks === 'function') {
        loadRecentTasks();
    }
    
    // 询问是否跳转到任务详情页
    if (confirm('是否立即查看流程详情？')) {
        window.location.href = `business/${getBusinessKey(businessType)}/index.html?taskId=${newTask.id}`;
    }
}

// 获取业务类型对应的key
function getBusinessKey(businessType) {
    const keyMap = {
        '到店营销': 'daodian',
        '即时零售': 'jishi',
        '物码营销': 'wuma'
    };
    return keyMap[businessType] || 'daodian';
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    // 如果在主页，加载最近任务
    if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
        loadRecentTasks();
    }
});

// 加载最近任务
function loadRecentTasks() {
    const recentTasksContainer = document.getElementById('recent-tasks');
    if (!recentTasksContainer) return;
    
    // 从localStorage获取任务数据
    const tasks = JSON.parse(localStorage.getItem('businessTasks') || '[]');
    
    if (tasks.length === 0) {
        recentTasksContainer.innerHTML = `
            <div class="text-center py-8 text-gray-500">
                <i class="fas fa-tasks text-4xl mb-4"></i>
                <p>暂无任务</p>
                <p class="text-sm mt-2">点击业务模块创建新任务</p>
            </div>
        `;
        return;
    }
    
    // 显示最近的5个任务
    const recentTasks = tasks.slice(-5).reverse();
    
    recentTasksContainer.innerHTML = recentTasks.map(task => `
        <div class="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div class="flex items-center space-x-3">
                <div class="w-3 h-3 rounded-full ${getStatusColor(task.status)}"></div>
                <div>
                    <p class="font-medium text-gray-900">${task.title}</p>
                    <p class="text-sm text-gray-500">${task.business} • ${task.createdAt}</p>
                </div>
            </div>
            <span class="px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(task.status)}">
                ${getStatusText(task.status)}
            </span>
        </div>
    `).join('');
}

// 获取状态颜色
function getStatusColor(status) {
    switch(status) {
        case 'pending': return 'bg-blue-500';
        case 'in-progress': return 'bg-yellow-500';
        case 'completed': return 'bg-green-500';
        default: return 'bg-gray-500';
    }
}

// 获取状态徽章样式
function getStatusBadge(status) {
    switch(status) {
        case 'pending': return 'bg-blue-100 text-blue-800';
        case 'in-progress': return 'bg-yellow-100 text-yellow-800';
        case 'completed': return 'bg-green-100 text-green-800';
        default: return 'bg-gray-100 text-gray-800';
    }
}

// 获取状态文本
function getStatusText(status) {
    switch(status) {
        case 'pending': return '待处理';
        case 'in-progress': return '进行中';
        case 'completed': return '已完成';
        default: return '未知';
    }
}

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    // 检查当前页面并执行相应的初始化
    const path = window.location.pathname;
    
    if (path.includes('/business/')) {
        initBusinessDetailPage();
    } else if (path.includes('/tasks/')) {
        initTasksPage();
    } else {
        initHomePage();
    }
})

function initHomePage() {
    // 主页初始化逻辑
    console.log('主页已加载');
}

function initBusinessDetailPage() {
    // 业务详情页初始化逻辑
    console.log('业务详情页已加载');

    const timelineView = document.getElementById('timeline-view');
    const cardView = document.getElementById('card-view');
    const timelineBtn = document.getElementById('timeline-btn');
    const cardBtn = document.getElementById('card-btn');

    if (timelineBtn && cardBtn) {
        timelineBtn.addEventListener('click', () => {
            timelineView.classList.remove('hidden');
            cardView.classList.add('hidden');
            timelineBtn.classList.add('bg-blue-600', 'text-white');
            timelineBtn.classList.remove('bg-white', 'text-gray-700');
            cardBtn.classList.add('bg-white', 'text-gray-700');
            cardBtn.classList.remove('bg-blue-600', 'text-white');
        });

        cardBtn.addEventListener('click', () => {
            timelineView.classList.add('hidden');
            cardView.classList.remove('hidden');
            cardBtn.classList.add('bg-blue-600', 'text-white');
            cardBtn.classList.remove('bg-white', 'text-gray-700');
            timelineBtn.classList.add('bg-white', 'text-gray-700');
            timelineBtn.classList.remove('bg-blue-600', 'text-white');
        });
    }

    // 添加阶段点击事件
    const timelineItems = document.querySelectorAll('.timeline-item');
    const cardItems = document.querySelectorAll('.phase-card');

    timelineItems.forEach(item => {
        item.addEventListener('click', () => {
            const stage = item.dataset.stage;
            syncViews(stage);
        });
    });

    cardItems.forEach(card => {
        card.addEventListener('click', () => {
            const stage = card.dataset.stage;
            syncViews(stage);
        });
    });
}

function syncViews(stage) {
    // 同步时间轴视图
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        if (item.dataset.stage === stage) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // 同步卡片视图
    const cardItems = document.querySelectorAll('.phase-card');
    cardItems.forEach(card => {
        if (card.dataset.stage === stage) {
            card.classList.add('border-blue-500', 'scale-105');
            card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            card.classList.remove('border-blue-500', 'scale-105');
        }
    });
}

function initTasksPage() {
    // 任务页面初始化逻辑
    console.log('任务页面已加载');
}

// 导出函数供其他页面使用
window.BusinessProcessSystem = {
    createTask,
    getUserTasks,
    updateTaskStage,
    downloadCases,
    downloadFile,
    downloadDeliverable,
    showFileTooltip,
    hideFileTooltip,
    renderProcessFlow,
    showAlert,
    formatDate,
    getStatusText,
    businessData,
    currentUser
};