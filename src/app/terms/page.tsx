import { Card } from '@/components/ui'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-secondary-off-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-secondary-dark-gray mb-4">
              服务条款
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
                1. 接受条款
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed">
                通过访问和使用 Yimate 网站及相关服务（以下统称"服务"），你同意接受本服务条款的所有约束。如果你不同意本条款的任何内容，请立即停止使用我们的服务。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                2. 服务描述
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed mb-4">
                Yimate 是一个为留学生提供租房信息和室友匹配服务的平台。我们提供的服务包括：
              </p>
              <ul className="list-disc list-inside text-secondary-medium-gray space-y-2 ml-4">
                <li>房源信息发布和搜索</li>
                <li>室友需求发布和匹配</li>
                <li>用户之间的在线沟通</li>
                <li>其他相关租房服务</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                3. 用户账户
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed mb-4">
                你需要创建一个账户才能使用某些服务。在注册过程中，你需要提供真实、准确、完整的信息，并妥善保管你的账户密码。
              </p>
              <p className="text-secondary-medium-gray leading-relaxed">
                你对你的账户下发生的所有活动负责。如果发现任何未经授权使用你的账户的情况，请立即通知我们。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                4. 用户行为规范
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed mb-4">
                使用我们的服务时，你同意不会：
              </p>
              <ul className="list-disc list-inside text-secondary-medium-gray space-y-2 ml-4">
                <li>发布虚假或误导性的房源信息</li>
                <li>从事任何违法活动</li>
                <li>骚扰、威胁或侵犯他人隐私</li>
                <li>发送垃圾信息或进行商业广告</li>
                <li>试图未经授权访问我们的系统</li>
                <li>上传或传播病毒或其他恶意代码</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                5. 房源信息
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed mb-4">
                用户在平台上发布的房源信息必须：
              </p>
              <ul className="list-disc list-inside text-secondary-medium-gray space-y-2 ml-4">
                <li>真实、准确地描述房源情况</li>
                <li>包含合法的房源内容</li>
                <li>不侵犯任何第三方的知识产权</li>
                <li>不包含欺诈性或欺骗性内容</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                6. 知识产权
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed">
                Yimate 网站及其内容（包括但不限于文本、图形、标识、按钮图标、图片、音频剪辑和软件）的知识产权归 Yimate 或其内容供应商所有。你不得未经授权复制、修改、分发、展示或使用这些内容。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                7. 免责声明
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed mb-4">
                Yimate 对以下事项不承担责任：
              </p>
              <ul className="list-disc list-inside text-secondary-medium-gray space-y-2 ml-4">
                <li>房源信息的真实性和准确性</li>
                <li>用户之间的交易和纠纷</li>
                <li>因使用服务而导致的任何直接或间接损失</li>
                <li>平台链接的第三方网站内容</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                8. 服务的修改和终止
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed">
                Yimate 保留随时修改、暂停或终止服务的权利，恕不另行通知。对于服务的任何修改，你继续使用服务即表示接受这些修改。
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                9. 争议解决
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed">
                本服务条款的解释和执行均适用美国加利福尼亚州法律。因本条款或服务引起的任何争议，应首先通过友好协商解决；协商不成的，提交美国仲裁协会仲裁解决。
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-secondary-dark-gray mb-4">
                10. 联系我们
              </h2>
              <p className="text-secondary-medium-gray leading-relaxed">
                如果你对本服务条款有任何疑问，请联系我们：support@yimate.com
              </p>
            </section>
          </div>
        </Card>
      </div>
    </div>
  )
}
