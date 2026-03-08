import { Card } from '@/components/ui'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-secondary-off-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-secondary-dark-gray mb-4">
              隐私政策
            </h1>
            <p className="text-xl text-secondary-medium-gray">
              最后更新：2026年3月7日
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="p-8">
          <div className="prose max-w-none">
            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                1. 简介
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed">
                Yimate 重视用户的隐私权益。本隐私政策说明了我们在你使用我们的服务时如何收集、使用、存储和保护你的个人信息。通过使用 Yimate 服务，你同意本隐私政策所述的数据处理方式。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                2. 信息收集
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed mb-4">
                我们收集以下类型的信息：
              </p>
              <ul className="list-disc list-inside text-secondary-medium-gray space-y-2 ml-4">
                <li><strong>账户信息</strong>：姓名、邮箱地址、电话号码、大学名称等</li>
                <li><strong>房源信息</strong>：你发布的房源地址、照片、描述等</li>
                <li><strong>使用数据</strong>：浏览历史、搜索记录、点击行为等</li>
                <li><strong>设备信息</strong>：设备类型、操作系统、浏览器类型等</li>
                <li><strong>通信记录</strong>：你与其他用户的聊天记录</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                3. 信息使用
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed mb-4">
                我们使用收集的信息用于：
              </p>
              <ul className="list-disc list-inside text-secondary-medium-gray space-y-2 ml-4">
                <li>提供、维护和改进我们的服务</li>
                <li>处理你的租房咨询和请求</li>
                <li>向你推送个性化的房源推荐</li>
                <li>发送服务通知和更新信息</li>
                <li>进行数据分析和市场研究</li>
                <li>防止欺诈和确保平台安全</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                4. 信息共享
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed mb-4">
                我们不会出售你的个人信息。在以下情况下，我们可能共享你的信息：
              </p>
              <ul className="list-disc list-inside text-secondary-medium-gray space-y-2 ml-4">
                <li><strong>房源咨询</strong>：当其他用户咨询你发布的房源时</li>
                <li><strong>室友匹配</strong>：当其他用户查看室友需求时</li>
                <li><strong>服务提供商</strong>：在必要范围内向提供技术支持的服务商提供</li>
                <li><strong>法律要求</strong>：根据法律要求或政府机构的合法请求</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                5. Cookie 和追踪技术
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed mb-4">
                我们使用 Cookie 和类似技术来：
              </p>
              <ul className="list-disc list-inside text-secondary-medium-gray space-y-2 ml-4">
                <li>记住你的登录状态和偏好设置</li>
                <li>分析网站流量和使用模式</li>
                <li>提供个性化的内容和广告</li>
                <li>改善用户体验</li>
              </ul>
              <p className="text-secondary-medium-gray leading-relaxed mt-4">
                你可以通过浏览器设置拒绝 Cookie，但这可能影响某些功能的正常使用。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                6. 数据安全
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed">
                我们采用行业标准的安全措施来保护你的个人信息，包括加密传输、安全存储和访问控制。然而，互联网数据传输无法保证 100% 安全，我们无法完全保证你信息的安全。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                7. 你的权利
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed mb-4">
                你对你的个人信息享有以下权利：
              </p>
              <ul className="list-disc list-inside text-secondary-medium-gray space-y-2 ml-4">
                <li><strong>访问权</strong>：查看我们保存的你的个人信息</li>
                <li><strong>更正权</strong>：更正不准确或不完整的信息</li>
                <li><strong>删除权</strong>：请求删除你的个人信息</li>
                <li><strong>导出权</strong>：导出你的个人数据</li>
                <li><strong>拒绝权</strong>：拒绝接收某些营销信息</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                8. 未成年人隐私
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed">
                我们的服务不面向未满 18 岁的未成年人。如果我们发现收集了未成年人的个人信息，我们将尽快删除这些信息。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                9. 政策变更
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed">
                我们可能会不时更新本隐私政策。任何重大变更都会在网站上公布，并更新"最后更新"日期。继续使用我们的服务即表示你接受更新后的政策。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                10. 联系我们
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed">
                如果你对本隐私政策有任何疑问或担忧，请联系我们：privacy@yimate.com
              </p>
            </section>
          </div>
        </Card>
      </div>
    </div>
  )
}
